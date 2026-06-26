import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, Sparkles } from "lucide-react";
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
      toast.success("Check your email 💌");
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main data-testid="forgot-page" className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-purple-100 p-8 sm:p-10">
        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-md">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl text-gray-900">
            Style<span className="text-brand-gradient">Mate</span>
          </span>
        </Link>

        <Link to="/login" data-testid="forgot-back-link" className="text-sm text-gray-500 hover:text-purple-600">
          ← Back to sign in
        </Link>

        <h1 className="mt-4 font-display font-bold text-3xl text-gray-900">
          Forgot password?
        </h1>
        <p className="mt-2 text-gray-600">
          No worries — we&rsquo;ll send you a reset link.
        </p>

        {!sent ? (
          <form onSubmit={submit} data-testid="forgot-form" className="mt-6 space-y-4">
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                data-testid="forgot-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full pl-12 pr-4 py-3.5 bg-purple-50/50 border border-purple-100 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all"
              />
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3">{error}</div>
            )}

            <button
              data-testid="forgot-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-gradient text-white font-semibold py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              {loading ? "Sending…" : "Send reset link"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>
        ) : (
          <div data-testid="forgot-sent" className="mt-6 space-y-4">
            <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 text-sm text-gray-800">
              ✅ If an account exists for that email, a reset link has been sent.
            </div>
            {devToken && (
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-5">
                <div className="text-xs font-semibold text-purple-700 mb-2">
                  Dev mode (mocked email)
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Email delivery is mocked. Use this token to reset:
                </p>
                <Link
                  to={`/reset-password?token=${devToken}`}
                  data-testid="forgot-dev-reset-link"
                  className="inline-flex items-center gap-2 bg-brand-gradient text-white px-5 py-2.5 rounded-full text-sm font-semibold"
                >
                  Go to reset page <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
