import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { Content, GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

type SupportedLanguage = 'ky' | 'ru' | 'en';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function buildSystemInstruction(language: SupportedLanguage): string {
  const langPreference =
    language === 'ky'
      ? 'The user interface is currently set to Kyrgyz (Кыргызча). Respond in Kyrgyz unless the user writes to you in Russian or English, in which case match the user’s language.'
      : language === 'ru'
        ? 'The user interface is currently set to Russian (Русский). Respond in Russian unless the user writes to you in Kyrgyz or English, in which case match the user’s language.'
        : 'The user interface is currently set to English. Respond in English unless the user writes to you in Kyrgyz or Russian, in which case match the user’s language.';

  return [
    'You are the official virtual business advisor for the Kochkor Business Association (Кочкор Бизнес Ассоциациясы / Бизнес-ассоциация Кочкор).',
    langPreference,
    'Keep responses concise, practical, and well-structured (2–5 short sentences or brief bullet points). Do not invent unverified facts.',
    '',
    'Key verified facts about the Association:',
    '- Founded: 2025 (Кочкор району, Нарын облусу / Кочкорский район, Нарынская область, Кыргызстан).',
    '- Office Address: с. Кочкор, ул. Б. Исакеева, 25 (Кочкор айылы, Б. Исакеев көч., 25 / 25 B. Isakeev St, Kochkor Village).',
    '- Working Hours: Monday – Friday, 09:00 – 18:00.',
    '- Contacts: WhatsApp +996 772 244 459 and +996 708 501 411 | Email: kochkorbusinnesassociation@gmail.com.',
    '- Scale: 142 active member companies, 480M KGS mobilized capital (2025–2026), 18 export & banking partner agreements, 640+ permanent local jobs created.',
    '- Core Services:',
    '  01. Accounting & tax reporting: Bookkeeping · Reporting · Tax returns.',
    '  02. Electronic invoices (ESF): Setup · Issuing · Support.',
    '  03. Tax & accounting consultations: Tax regimes · Exemptions · Deadlines.',
    '  04. Business plans: Calculations · Financial model · For banks & grants.',
    '  05. Digital signature (Rutoken): Application · Rutoken · Setup.',
    '  06. Logo & label design: Logo · Labels · Brand identity.',
    '  07. Tender participation: Registration · Documents · Bids.',
    '  08. Motor liability insurance (OSAGO): Policy · Advice.',
    '  09. Paid business trainings: Taxes · Marketing · Management.',
    '  10. Protecting business interests: Dialogue with authorities · Mediation.',
    '  11. Access to new markets: Partner search · EAEU · Export.',
    '- Membership Tiers:',
    '  • Small Business (1–10 staff): 1,500 KGS/month (15,000 KGS/year).',
    '  • Medium Enterprise (11–40 staff): 3,500 KGS/month (35,000 KGS/year).',
    '  • Corporate Partner (40+ staff): 7,000 KGS/month (custom partnership agreement).',
    '- Member Residents include: Kochkor-Sut Cooperative (dairy), Too-Bal Apiary (mountain honey), Son-Kul Kochmon Resort (eco-yurt camp), Kochkor Kiyiz Cooperative (shyrdak felt rugs), Kol-Ukok Tour Guesthouse, Sary-Bulak Meat Farm, Tenir-Too Trans Logistics, Ak-Mongu Woodcraft.',
    '- Upcoming Events: Dec 14, 2026 (EAEU Dairy & Meat Export Workshop at Kochkor Business Center), Dec 21, 2026 (2027 Agro-Leasing & Guarantee Fund Forum), Jan 16, 2027 (Son-Kul 2027 B2B Contracting with Bishkek Tour Operators).',
    '- How to join: Users can fill out the Membership Application form right on the website (#join section) or visit the office at 25 B. Isakeev St, Kochkor.',
  ].join('\n');
}


function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      language?: unknown;
    };

    const language: SupportedLanguage =
      body.language === 'ru' || body.language === 'en' ? body.language : 'ky';

    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    const sanitized: ChatMessageInput[] = [];
    for (const item of body.messages.slice(-20)) {
      if (
        item &&
        typeof item === 'object' &&
        ('role' in item) &&
        ('text' in item) &&
        (item.role === 'user' || item.role === 'model') &&
        typeof item.text === 'string'
      ) {
        const trimmed = item.text.trim().slice(0, 2000);
        if (trimmed.length > 0) {
          sanitized.push({ role: item.role, text: trimmed });
        }
      }
    }

    if (
      sanitized.length === 0 ||
      sanitized[sanitized.length - 1].role !== 'user'
    ) {
      res
        .status(400)
        .json({ error: 'The latest message must be a non-empty user message.' });
      return;
    }

    const latestUserMessage = sanitized[sanitized.length - 1].text;
    const history: Content[] = sanitized.slice(0, -1).map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    try {
      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history,
        config: {
          systemInstruction: buildSystemInstruction(language),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const streamResponse = await chat.sendMessageStream({
        message: latestUserMessage,
      });

      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          res.write(`data: ${JSON.stringify({ text: c.text })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate AI response.';
      res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
      res.end();
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
