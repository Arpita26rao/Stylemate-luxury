import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowUpRight } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
import { toast } from "sonner";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [devToken, setDevToken] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/forgot-password", { email: email.trim() });
      setSent(true);
      if (data._dev_token) setDevToken(data._dev_token);
      toast.success("Check your email for the reset link");
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      data-testid="forgot-page"
      className="min-h-screen flex items-center justify-center bg-[#FAF9FC] px-6"
    >
      <div className="max-w-md w-full bg-white border border-[#E8E2F0] p-10 sm:p-14">
        <Link
          to="/login"
          data-testid="forgot-back-link"
          className="text-xs tracking-[0.25em] uppercase text-[#4A4553] hover:text-[#1A1523] transition-colors"
        >
          ← Sign in
        </Link>

        <div className="mt-6 text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">
          Recovery
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1523] mt-2 leading-tight">
          Forgot password.
        </h1>
        <p className="mt-3 text-sm text-[#4A4553]">
          Enter your email — we&rsquo;ll send a quiet note with a reset link.
        </p>

        {!sent ? (
          <form onSubmit={submit} className="mt-8 space-y-6" data-testid="forgot-form">
            <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
              <Mail size={16} className="text-[#9D84B7] mr-3" />
              <input
                data-testid="forgot-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
                className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
              />
            </div>

            {error && (
              <div className="bg-[#FAF0F0] border border-[#E8C8C8] text-[#7A2222] text-sm px-4 py-3">
                {error}
              </div>
            )}

            <button
              data-testid="forgot-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-3 bg-[#1A1523] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors duration-500 disabled:opacity-50"
            >
              {loading ? "Sending…" : "Send reset link"}
              {!loading && <ArrowUpRight size={14} />}
            </button>
          </form>
        ) : (
          <div data-testid="forgot-sent" className="mt-8 space-y-6">
            <div className="bg-[#F3EDF7] border border-[#E8E2F0] p-6">
              <p className="text-sm text-[#1A1523]">
                If an account exists for that email, a reset link has been sent.
              </p>
            </div>
            {devToken && (
              <div className="bg-[#1A1523] text-white p-6">
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#C6B0E2] mb-3">
                  Dev convenience (mocked email)
                </div>
                <p className="text-sm mb-4 text-white/80">
                  Real email delivery is mocked. Use this token to reset:
                </p>
                <Link
                  to={`/reset-password?token=${devToken}`}
                  data-testid="forgot-dev-reset-link"
                  className="inline-flex items-center gap-2 text-[#C6B0E2] hover:text-white text-xs uppercase tracking-[0.2em]"
                >
                  Go to reset page <ArrowUpRight size={12} />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
