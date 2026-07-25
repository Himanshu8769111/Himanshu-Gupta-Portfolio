import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, X, Sparkles, User, RefreshCw, MessageSquareCode } from 'lucide-react';

interface AskAiWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export const AskAiWidget: React.FC<AskAiWidgetProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "👋 Hi! I'm Himanshu Gupta's AI Portfolio Assistant powered by Gemini. Ask me anything about his skills, hackathons, or projects!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const suggestedQuestions = [
    'What are Himanshu’s top technical skills?',
    'Tell me about his AI Healthcare project.',
    'What hackathons has Himanshu participated in?',
    'What college does Himanshu study at?',
  ];

  const handleSend = async (queryText?: string) => {
    const messageToSend = queryText || input;
    if (!messageToSend.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: messageToSend };
    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageToSend,
          history: messages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = await response.json();
      const botMsg: ChatMessage = {
        role: 'assistant',
        text: data.response || 'I am ready to answer any questions about Himanshu Gupta!',
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: "Himanshu Gupta is a Computer Science Engineering student at UIT RGPV Shivpuri skilled in React, Gemini API, C++, and Full Stack web development!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            className="relative w-full max-w-lg glass border-violet-500/30 rounded-2xl p-6 shadow-2xl flex flex-col h-[580px] max-h-[85vh] text-gray-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white/5 border border-violet-500/30 text-violet-400">
                  <Bot className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-1.5 uppercase tracking-wide font-mono">
                    Ask AI About Himanshu
                  </h3>
                  <p className="text-[9px] font-mono text-violet-400 uppercase tracking-wider">Powered by Google Gemini API</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-2 scrollbar-thin">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 ${
                    m.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded flex items-center justify-center text-[10px] flex-shrink-0 ${
                      m.role === 'user'
                        ? 'bg-white text-black font-bold'
                        : 'bg-white/10 text-violet-300 border border-violet-500/30'
                    }`}
                  >
                    {m.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                  </div>

                  <div
                    className={`p-3 rounded-xl text-xs max-w-[82%] leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-violet-600 text-white rounded-tr-none font-sans'
                        : 'bg-black/60 border border-white/10 text-gray-200 rounded-tl-none font-sans'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-[10px] text-violet-400 font-mono p-2 uppercase tracking-wider">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Thinking...
                </div>
              )}
            </div>

            {/* Suggested Chips */}
            <div className="mb-3">
              <span className="text-[9px] font-mono text-gray-400 block mb-1.5 uppercase tracking-wider">Suggested Queries:</span>
              <div className="flex flex-wrap gap-1.5">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    className="px-2.5 py-1 rounded bg-black/50 hover:bg-white/10 border border-white/10 text-violet-300 text-[9px] font-mono text-left transition-colors uppercase tracking-wider"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 pt-2 border-t border-white/10"
            >
              <input
                type="text"
                placeholder="Ask about Himanshu's experience or skills..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-200 focus:outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2 rounded-xl bg-white text-black hover:bg-gray-200 disabled:opacity-50 transition-colors font-bold"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
