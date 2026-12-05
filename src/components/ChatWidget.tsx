import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { Language } from '../data/associationData';

interface ChatWidgetProps {
  language: Language;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ChatCopy {
  launcherLabel: string;
  title: string;
  subtitle: string;
  welcome: string;
  placeholder: string;
  sendAria: string;
  resetAria: string;
  closeAria: string;
  typingLabel: string;
  errorPrefix: string;
  retryBtn: string;
  quickPrompts: string[];
}

const CHAT_COPY: Record<Language, ChatCopy> = {
  ky: {
    launcherLabel: 'ИИ-кеңешчи',
    title: 'Кочкор Бизнес · Кеңешчи',
    subtitle: 'Мүчөлүк, каржылоо жана долбоорлор боюнча суроо бериңиз',
    welcome:
      'Саламатсызбы! Мен Кочкор Бизнес Ассоциациясынын виртуалдык кеңешчисимин. Мүчөлүк шарттары, жеңилдетилген насыя, экспорт же алдыдагы иш-чаралар тууралуу суроо берсеңиз болот.',
    placeholder: 'Сурооңузду жазыңыз...',
    sendAria: 'Билдирүү жөнөтүү',
    resetAria: 'Маекти жаңылоо',
    closeAria: 'Чатты жабуу',
    typingLabel: 'Жооп даярдалууда...',
    errorPrefix: 'Ката кетти:',
    retryBtn: 'Кайра аракет кылуу',
    quickPrompts: [
      'Ассоциацияга кантип мүчө болсо болот?',
      'Жеңилдетилген насыя шарттары кандай?',
      'Кеңсе кайсы даректе жайгашкан?',
    ],
  },
  ru: {
    launcherLabel: 'ИИ-консультант',
    title: 'Кочкор Бизнес · Консультант',
    subtitle: 'Вопросы по членству, финансированию и проектам',
    welcome:
      'Здравствуйте! Я виртуальный консультант Бизнес-ассоциации Кочкор. Помогу с информацией о тарифах членства, льготном кредитовании, экспорте и ближайших мероприятиях.',
    placeholder: 'Напишите ваш вопрос...',
    sendAria: 'Отправить сообщение',
    resetAria: 'Очистить чат',
    closeAria: 'Закрыть чат',
    typingLabel: 'Печатает ответ...',
    errorPrefix: 'Ошибка:',
    retryBtn: 'Повторить',
    quickPrompts: [
      'Как вступить в ассоциацию и какие тарифы?',
      'Как получить льготный кредит или грант?',
      'Где находится офис и график работы?',
    ],
  },
  en: {
    launcherLabel: 'AI Advisor',
    title: 'Kochkor Business · Advisor',
    subtitle: 'Ask about membership, financing, and programs',
    welcome:
      'Hello! I am the Kochkor Business Association virtual advisor. Ask me about membership tiers, concessional loans, export support, member companies, or upcoming workshops.',
    placeholder: 'Ask a question...',
    sendAria: 'Send message',
    resetAria: 'Reset conversation',
    closeAria: 'Close chat',
    typingLabel: 'Generating reply...',
    errorPrefix: 'Error:',
    retryBtn: 'Retry',
    quickPrompts: [
      'How do I join and what are the membership fees?',
      'How does concessional loan & grant support work?',
      'Where is your office located?',
    ],
  },
};

export function ChatWidget({ language }: ChatWidgetProps) {
  const copy = CHAT_COPY[language];
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const lastFailedHistoryRef = useRef<ChatMessage[] | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming, isOpen, errorMessage]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const streamReply = async (conversationHistory: ChatMessage[]) => {
    setIsStreaming(true);
    setErrorMessage(null);
    lastFailedHistoryRef.current = conversationHistory;

    const assistantId = `model-${Date.now()}`;
    setMessages([...conversationHistory, { id: assistantId, role: 'model', text: '' }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          messages: conversationHistory.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        let serverError = `HTTP ${response.status}`;
        try {
          const payload = (await response.json()) as { error?: string };
          if (payload.error) serverError = payload.error;
        } catch {
          // ignore parse failure
        }
        throw new Error(serverError);
      }

      if (!response.body) {
        throw new Error('Empty response stream.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const jsonStr = trimmed.slice(5).trim();
          if (!jsonStr) continue;

          const parsed = JSON.parse(jsonStr) as {
            text?: string;
            error?: string;
            done?: boolean;
          };

          if (parsed.error) {
            throw new Error(parsed.error);
          }

          if (parsed.text) {
            accumulated += parsed.text;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, text: accumulated } : m
              )
            );
          }
        }
      }

      lastFailedHistoryRef.current = null;
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Unable to reach AI advisor.';
      setErrorMessage(msg);
      setMessages(conversationHistory);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSend = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setInput('');
    void streamReply(nextHistory);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const handleReset = () => {
    if (isStreaming) return;
    setMessages([]);
    setErrorMessage(null);
    lastFailedHistoryRef.current = null;
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen ? (
        <section
          aria-label={copy.title}
          className="w-[calc(100vw-2.5rem)] sm:w-[400px] h-[520px] max-h-[82vh] bg-white border border-slate-200 rounded-xl shadow-xl flex flex-col overflow-hidden"
        >
          {/* Chat Header */}
          <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="text-sm font-bold truncate">{copy.title}</h2>
              <p className="text-xs text-slate-300 truncate">{copy.subtitle}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={isStreaming}
                  aria-label={copy.resetAria}
                  className="w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.closeAria}
                className="w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50"
          >
            {/* Initial Greeting */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 text-sm text-slate-700 leading-relaxed">
              {copy.welcome}
            </div>

            {/* Starter Quick Prompts */}
            {messages.length === 0 && (
              <div className="space-y-2">
                {copy.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="w-full text-left px-3.5 py-2.5 text-xs font-medium text-blue-900 bg-white border border-slate-200 rounded-lg hover:border-blue-800 hover:bg-blue-50/50 transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Conversation History */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-blue-800 text-white'
                        : 'bg-white border border-slate-200 text-slate-800'
                    }`}
                  >
                    {msg.text || (isStreaming ? copy.typingLabel : '')}
                  </div>
                </div>
              );
            })}

            {/* Error Notice */}
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 space-y-2">
                <p>
                  <span className="font-semibold">{copy.errorPrefix}</span>{' '}
                  {errorMessage}
                </p>
                {lastFailedHistoryRef.current && (
                  <button
                    type="button"
                    onClick={() => {
                      if (lastFailedHistoryRef.current) {
                        void streamReply(lastFailedHistoryRef.current);
                      }
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 cursor-pointer"
                  >
                    {copy.retryBtn}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              disabled={isStreaming}
              aria-label={copy.placeholder}
              className="flex-1 h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-800 focus:bg-white disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isStreaming || input.trim().length === 0}
              aria-label={copy.sendAria}
              className="w-10 h-10 rounded-lg bg-blue-800 text-white flex items-center justify-center hover:bg-blue-900 transition-colors shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-blue-800"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setTimeout(() => inputRef.current?.focus(), 50);
          }}
          className="inline-flex items-center gap-2.5 px-4 py-3 min-h-[44px] text-sm font-semibold text-white bg-blue-800 rounded-xl shadow-lg hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.launcherLabel}</span>
        </button>
      )}
    </div>
  );
}
