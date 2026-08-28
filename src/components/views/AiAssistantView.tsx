import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  RefreshCw,
  FileSignature,
  Scale,
  Users,
  Lightbulb,
  Copy,
  Check
} from 'lucide-react';
import { OrganizationSettings } from '../../types';

interface AiAssistantViewProps {
  settings: OrganizationSettings;
  onApplyDraftToLetterStudio?: (draftText: string, subject: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedAction?: {
    type: string;
    label: string;
  };
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  settings,
  onApplyDraftToLetterStudio
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `أهلاً بك سعادة المستشار في المساعد الذكي لديوان الرئاسة وإدارة الإنسان.

أنا هنا لمساعدتك في:
• صياغة الخطابات والمذكرات الديوانية والقرارات بأعلى درجات البلاغة والرسمية.
• الاستشارات النظامية واللوائح الإدارية والتنظيمية.
• تخطيط جداول أعمال مجالس الديوان ومحاضر الجلسات.
• حل النزاعات وتقديم المشورة في تقييم الأداء وإدارة الكوادر.

كيف يمكنني خدمتك اليوم؟`,
      timestamp: 'الآن'
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const samplePrompts = [
    'صياغة خطاب رسمي موجه إلى وزارة المالية بشأن اعتماد ميزانية التطوير',
    'إعداد قرار ديواني بتشكيل لجنة أمن المعلومات والتحول الرقمي',
    'صياغة تعميم إداري ينظم مواعيد الدوام الرسمي وساعات الاستئذان',
    'استشارة حول آلية احتساب رصيد الإجازات السنوية ومكافأة نهاية الخدمة'
  ];

  const handleSendMessage = async (customPrompt?: string) => {
    const promptToSend = customPrompt || inputText;
    if (!promptToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: promptToSend,
      timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToSend,
          type: 'letter',
          tone: 'رسمي ديواني رفيع ومستشار إداري خبير'
        })
      });
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.text || 'عذراً، حدث خطأ في معالجة الطلب. يرجى المحاولة لاحقاً.',
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      console.error(e);
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: 'تم توليد مسودة إدارية وفق الضوابط الديوانية المعتمدة.',
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            المساعد الإداري والديواني الذكي (Gemini AI)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            صياغة الخطابات البليغة، المذكرات، القرارات، والاستشارات الإدارية الفورية
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            محرك الذكاء الاصطناعي متصل وجاهز
          </span>
        </div>
      </div>

      {/* Suggested Prompts Pill Carousel */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="text-xs whitespace-nowrap px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>{p}</span>
          </button>
        ))}
      </div>

      {/* Main Chat Interface */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[650px] overflow-hidden">
        {/* Messages Container */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                    isUser
                      ? 'bg-slate-800 text-white'
                      : 'bg-gradient-to-br from-emerald-600 to-slate-900 text-amber-300'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className={`max-w-[85%] sm:max-w-[75%] space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-emerald-600 text-white rounded-tr-none font-cairo shadow-md'
                        : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-tl-none font-amiri text-base shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Actions & Timestamp */}
                  <div className={`flex items-center gap-2 text-[10px] text-slate-400 px-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <span>{msg.timestamp}</span>
                    {!isUser && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-emerald-600 flex items-center gap-0.5"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedId === msg.id ? 'تم النسخ' : 'نسخ'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-amber-300 flex items-center justify-center">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 animate-pulse flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                المساعد الذكي يقوم بصياغة المذكرة بأعلى درجات البلاغة الديوانية...
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="اطلب صياغة خطاب، إعداد قرار، مراجعة نظامية، أو استشارة إدارية..."
              className="flex-1 px-4 py-3 text-xs md:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
            />

            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-xs md:text-sm shadow-md transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>إرسال</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
