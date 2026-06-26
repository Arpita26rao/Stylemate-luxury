import { useEffect, useRef, useState } from "react";
import { Send, MessageCircle, Sparkles } from "lucide-react";
import api from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import { toast } from "sonner";

const QUICK_PROMPTS = [
  { text: "What should I wear today?", emoji: "👕" },
  { text: "What colour suits me?", emoji: "🎨" },
  { text: "Suggest an interview outfit.", emoji: "💼" },
  { text: "Suggest a wedding outfit.", emoji: "👰" },
  { text: "Suggest a college outfit.", emoji: "🎓" },
];

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef();

  useEffect(() => {
    api.get("/chat/history").then(({ data }) => setMessages(data.messages || [])).catch(() => {});
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const send = async (text) => {
    const msg = (text ?? input).trim();
    if (!msg || sending) return;
    setInput("");
    const optimistic = { role: "user", content: msg };
    setMessages((m) => [...m, optimistic]);
    setSending(true);
    try {
      const { data } = await api.post("/chat", { message: msg });
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      toast.error("Could not reach the stylist");
      setMessages((m) => m.filter((x) => x !== optimistic));
    } finally {
      setSending(false);
    }
  };

  return (
    <div data-testid="chat-page" className="min-h-screen bg-gradient-to-br from-purple-50/40 via-white to-pink-50/40 flex flex-col">
      <AppNavbar />

      <section className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col">
        <div className="mb-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-gradient flex items-center justify-center shadow-lg shadow-purple-200">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
              Ask your stylist
            </h1>
            <p className="text-sm text-gray-600">Powered by Gemini AI</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white rounded-3xl border border-purple-100 shadow-lg shadow-purple-50 overflow-hidden">
          <div data-testid="chat-messages" className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 min-h-[420px] max-h-[60vh]">
            {messages.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle size={22} className="text-purple-600" />
                </div>
                <h3 className="font-display font-semibold text-lg text-gray-900">
                  Start a conversation 💬
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Try one of these or ask your own question.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p.text}
                      data-testid={`chat-quick-${p.text.slice(0, 10).toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      onClick={() => send(p.text)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-full text-sm font-medium transition-colors"
                    >
                      <span>{p.emoji}</span>
                      {p.text}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <div key={i} data-testid={`chat-message-${m.role}-${i}`} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] ${m.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-500 mb-1 px-1">
                      {m.role === "user" ? "You" : "✨ StyleMate"}
                    </div>
                    <div className={`px-4 sm:px-5 py-3 rounded-2xl whitespace-pre-wrap leading-relaxed text-sm sm:text-base ${
                      m.role === "user"
                        ? "bg-brand-gradient text-white rounded-tr-sm"
                        : "bg-purple-50 text-gray-800 rounded-tl-sm"
                    }`}>
                      {m.content}
                    </div>
                  </div>
                </div>
              ))
            )}
            {sending && (
              <div data-testid="chat-typing" className="flex justify-start">
                <div className="bg-purple-50 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} data-testid="chat-form" className="border-t border-purple-100 p-3 sm:p-4 flex items-center gap-2 bg-purple-50/30">
            <input
              data-testid="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about fashion…"
              disabled={sending}
              className="flex-1 px-4 py-3 bg-white border border-purple-100 rounded-full text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all"
            />
            <button
              data-testid="chat-send-btn"
              type="submit"
              disabled={!input.trim() || sending}
              className="inline-flex items-center gap-2 bg-brand-gradient text-white font-semibold px-4 sm:px-5 py-3 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <Send size={14} />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
