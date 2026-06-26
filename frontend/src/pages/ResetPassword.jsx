import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Lock, ArrowUpRight } from "lucide-react";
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
      toast.success("Password updated", { description: "Sign in with your new password." });
      navigate("/login");
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      data-testid="reset-page"
      className="min-h-screen flex items-center justify-center bg-[#FAF9FC] px-6"
    >
      <div className="max-w-md w-full bg-white border border-[#E8E2F0] p-10 sm:p-14">
        <Link
          to="/login"
          data-testid="reset-back-link"
          className="text-xs tracking-[0.25em] uppercase text-[#4A4553] hover:text-[#1A1523] transition-colors"
        >
          ← Sign in
        </Link>

        <div className="mt-6 text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">
          New Password
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1523] mt-2 leading-tight">
          Reset password.
        </h1>

        <form onSubmit={submit} className="mt-8 space-y-6" data-testid="reset-form">
          <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
            <input
              data-testid="reset-token-input"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="reset token"
              className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
            />
          </div>
          <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
            <Lock size={16} className="text-[#9D84B7] mr-3" />
            <input
              data-testid="reset-password-input"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="new password (min 6 characters)"
              className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
            />
          </div>

          {error && (
            <div data-testid="reset-error" className="bg-[#FAF0F0] border border-[#E8C8C8] text-[#7A2222] text-sm px-4 py-3">
              {error}
            </div>
          )}

          <button
            data-testid="reset-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-3 bg-[#1A1523] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors duration-500 disabled:opacity-50"
          >
            {loading ? "Updating…" : "Update password"}
            {!loading && <ArrowUpRight size={14} />}
          </button>
        </form>
      </div>
    </main>
  );
}
