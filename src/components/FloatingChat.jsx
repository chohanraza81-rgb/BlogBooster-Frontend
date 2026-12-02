import { useState, useRef, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { MessageCircle, X, Send, Sparkles, Crown } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { api, endpoints } from '@/lib/api';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';

const WELCOME = {
  pro: "Hi! I'm your Blog Mentor. Ask me anything about your blog — traffic, AdSense, keywords, or monetization. I have access to your projects and articles, so my advice is personalized.",
  free: "Hi! I'm your Blog Mentor. Upgrade to Pro to get personalized advice based on your projects and articles.",
};

export default function FloatingChat() {
  const { isPro, triggerUpgrade } = useOutletContext() || {};
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const send = useMutation({
    mutationFn: async (message) => {
      const { data } = await endpoints.chat({ message });
      return data.reply;
    },
    onSuccess: (reply) => {
      setMessages((m) => [...m, { role: 'assistant', content: reply }]);
    },
    onError: (err) => {
      if (err.code === 'PRO_REQUIRED') {
        triggerUpgrade?.('pro');
      } else {
        setMessages((m) => [...m, {
          role: 'assistant',
          content: `Sorry, something went wrong: ${err.message}`,
        }]);
      }
    },
  });

  const handleSend = () => {
    const text = input.trim();
    if (!text || send.isPending) return;
    if (!isPro) {
      triggerUpgrade?.('pro');
      return;
    }
    setMessages((m) => [...m, { role: 'user', content: text }]);
    setInput('');
    send.mutate(text);
  };

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, send.isPending]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg flex items-center justify-center transition-all hover:scale-105"
          aria-label="Open AI Mentor"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-6 right-6 z-40 w-[380px] max-w-[calc(100vw-2rem)] h-[560px] max-h-[calc(100vh-3rem)] bg-white rounded-2xl shadow-lg border border-gray-200 flex flex-col overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="h-14 bg-navy-900 flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500 text-navy-900 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">Blog Mentor</p>
                <p className="text-[10px] text-gray-400 leading-tight">
                  {isPro ? 'AI · Personalized' : 'Upgrade required'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:bg-navy-800 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.length === 0 && (
              <div className="rounded-xl bg-white border border-gray-200 p-3">
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isPro ? WELCOME.pro : WELCOME.free}
                </p>
                {isPro && (
                  <div className="mt-3 space-y-1.5">
                    {[
                      'Why is my traffic not growing?',
                      'What should I write next?',
                      'Is my blog AdSense-ready?',
                    ].map((q) => (
                      <button
                        key={q}
                        onClick={() => { setInput(q); inputRef.current?.focus(); }}
                        className="w-full text-left text-xs px-2.5 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-navy-700"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
                {!isPro && (
                  <Button
                    variant="pro"
                    size="sm"
                    className="w-full mt-3"
                    onClick={() => triggerUpgrade?.('pro')}
                  >
                    <Crown className="w-3.5 h-3.5" /> Upgrade to chat
                  </Button>
                )}
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  'max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap',
                  m.role === 'user'
                    ? 'bg-emerald-500 text-white ml-auto rounded-br-sm'
                    : 'bg-white border border-gray-200 text-navy-700 rounded-bl-sm'
                )}
              >
                {m.content}
              </div>
            ))}

            {send.isPending && (
              <div className="bg-white border border-gray-200 px-3 py-2 rounded-2xl rounded-bl-sm w-fit">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-200 bg-white shrink-0">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={isPro ? 'Ask anything about your blog…' : 'Upgrade to chat'}
                disabled={!isPro}
                rows={1}
                className="input min-h-[40px] max-h-[120px] resize-none py-2.5 disabled:bg-gray-50 disabled:cursor-not-allowed"
                style={{ height: 'auto' }}
              />
              <Button
                variant="primary"
                onClick={handleSend}
                disabled={!input.trim() || send.isPending || !isPro}
                className="h-10 w-10 p-0 shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-[10px] text-gray-400 mt-1.5 text-center">
              AI may be inaccurate. Verify before acting.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
