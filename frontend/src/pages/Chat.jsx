import { useEffect, useRef, useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import api from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import { toast } from "sonner";

const QUICK_PROMPTS = [
  "What should I wear today?",
  "What colour suits me?",
  "Suggest an interview outfit.",
  "Suggest a wedding outfit.",
  "Suggest a college outfit.",
];

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef();

  const load = async () => {
    try {
      const { data } = await api.get("/chat/history");
      setMessages(data.messages || []);
    } catch {
      /* empty */
    }
  };

  useEffect(() => {
    load();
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
    <div data-testid="chat-page" className="min-h-screen bg-[#FAF9FC] flex flex-col">
      <AppNavbar />

      <section className="flex-1 max-w-4xl w-full mx-auto px-6 lg:px-8 py-10 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-12 bg-[#9D84B7]" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7]">Concierge</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1523] leading-tight">
          Ask your stylist <em className="italic text-[#7B5C9D]">anything.</em>
        </h1>

        <div className="mt-8 bg-white border border-[#E8E2F0] flex-1 flex flex-col">
          <div data-testid="chat-messages" className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 max-h-[60vh] min-h-[400px]">
            {messages.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle size={32} className="mx-auto text-[#9D84B7]" />
                <p className="mt-4 text-[#4A4553]">Start a quiet conversation.</p>
                <div className="mt-8 flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p}
                      data-testid={`chat-quick-${p.slice(0, 10).toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      onClick={() => send(p)}
                      className="px-4 py-2 text-xs border border-[#E8E2F0] hover:border-[#1A1523] text-[#1A1523] transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <div
                  key={i}
                  data-testid={`chat-message-${m.role}-${i}`}
                  className={`max-w-[85%] ${m.role === "user" ? "ml-auto" : ""}`}
                >
                  <div className="text-[10px] tracking-[0.25em] uppercase text-[#9D84B7] mb-2">
                    {m.role === "user" ? "You" : "StyleMate"}
                  </div>
                  <div
                    className={`px-5 py-4 leading-relaxed whitespace-pre-wrap text-sm ${
                      m.role === "user"
                        ? "bg-[#1A1523] text-white"
                        : "bg-[#F3EDF7] text-[#1A1523]"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))
            )}
            {sending && (
              <div data-testid="chat-typing" className="flex items-center gap-2 text-[#9D84B7] text-xs uppercase tracking-[0.3em]">
                <span className="w-2 h-2 bg-[#9D84B7] rounded-full animate-pulse" />
                Stylist composing…
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            data-testid="chat-form"
            className="border-t border-[#E8E2F0] p-4 flex items-center gap-3"
          >
            <input
              data-testid="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What should I wear to a sunset wedding in Goa?"
              disabled={sending}
              className="flex-1 bg-transparent py-3 px-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
            />
            <button
              data-testid="chat-send-btn"
              type="submit"
              disabled={!input.trim() || sending}
              className="inline-flex items-center gap-2 bg-[#1A1523] text-white px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#7B5C9D] transition-colors disabled:opacity-40"
            >
              <Send size={14} />
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
