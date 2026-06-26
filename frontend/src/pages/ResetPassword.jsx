import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Lock, KeyRound, ArrowRight, Sparkles } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
import { toast } from "sonner";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState(params.get("token") || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/reset-password", { token: token.trim(), password });
      toast.success("Password updated 🎉");
      navigate("/login");
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main data-testid="reset-page" className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-purple-100 p-8 sm:p-10">
        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-md">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl text-gray-900">
            Style<span className="text-brand-gradient">Mate</span>
          </span>
        </Link>

        <Link to="/login" data-testid="reset-back-link" className="text-sm text-gray-500 hover:text-purple-600">
          ← Back to sign in
        </Link>

        <h1 className="mt-4 font-display font-bold text-3xl text-gray-900">
          Reset password
        </h1>
        <p className="mt-2 text-gray-600">Set a new password and you&rsquo;re back in.</p>

        <form onSubmit={submit} data-testid="reset-form" className="mt-6 space-y-4">
          <div className="relative">
            <KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              data-testid="reset-token-input"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Reset token"
              className="w-full pl-12 pr-4 py-3.5 bg-purple-50/50 border border-purple-100 rounded-2xl focus:outline-none focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all"
            />
          </div>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              data-testid="reset-password-input"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New password (min 6 characters)"
              className="w-full pl-12 pr-4 py-3.5 bg-purple-50/50 border border-purple-100 rounded-2xl focus:outline-none focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all"
            />
          </div>

          {error && (
            <div data-testid="reset-error" className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <button
            data-testid="reset-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-gradient text-white font-semibold py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            {loading ? "Updating…" : "Update password"}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>
      </div>
    </main>
  );
}
