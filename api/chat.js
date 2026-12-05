// Vercel serverless function: POST /api/chat  (needs GEMINI_API_KEY in Vercel env vars)
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

function buildSystemInstruction(language) {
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


export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    res.status(500).json({ error: 'GEMINI_API_KEY is not configured in Vercel.' });
    return;
  }
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const language = body.language === 'ru' || body.language === 'en' ? body.language : 'ky';
  const sanitized = (Array.isArray(body.messages) ? body.messages.slice(-20) : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string')
    .map((m) => ({ role: m.role, text: m.text.trim().slice(0, 2000) }))
    .filter((m) => m.text.length > 0);
  if (!sanitized.length || sanitized[sanitized.length - 1].role !== 'user') {
    res.status(400).json({ error: 'The latest message must be a non-empty user message.' });
    return;
  }
  const latest = sanitized[sanitized.length - 1].text;
  const history = sanitized.slice(0, -1).map((m) => ({ role: m.role, parts: [{ text: m.text }] }));

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  try {
    const ai = new GoogleGenAI({ apiKey });
    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      history,
      config: {
        systemInstruction: buildSystemInstruction(language),
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });
    const stream = await chat.sendMessageStream({ message: latest });
    for await (const chunk of stream) {
      if (chunk.text) res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
    }
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate AI response.';
    res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
  }
  res.end();
}
