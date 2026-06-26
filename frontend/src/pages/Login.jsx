import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowUpRight, Mail, Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from || "/dashboard";

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await login(email.trim(), password);
    setLoading(false);
    if (res.ok) {
      toast.success("Welcome back", { description: `Signed in as ${res.user.email}` });
      navigate(from);
    } else {
      setError(res.error);
    }
  };

  return (
    <main
      data-testid="login-page"
      className="min-h-screen grid lg:grid-cols-2 bg-white"
    >
      <div className="hidden lg:block relative overflow-hidden bg-[#1A1523]">
        <img
          src="https://images.pexels.com/photos/1066171/pexels-photo-1066171.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=900"
          alt="StyleMate"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1A1523]/70 via-transparent to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#C6B0E2] mb-4">
            The Atelier
          </div>
          <h2 className="font-serif text-4xl leading-tight">
            Welcome back to your <em className="italic text-[#C6B0E2]">private styliste.</em>
          </h2>
        </div>
      </div>

      <div className="flex flex-col justify-center px-8 sm:px-16 py-16 relative">
        <Link
          to="/"
          data-testid="login-back-home"
          className="absolute top-8 left-8 sm:left-16 text-xs tracking-[0.25em] uppercase text-[#4A4553] hover:text-[#1A1523] transition-colors"
        >
          ← StyleMate
        </Link>

        <div className="max-w-md w-full mx-auto">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-4">
            Members
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1523] leading-tight">
            Sign in.
          </h1>
          <p className="mt-3 text-[#4A4553]">
            Continue your styling journey.
          </p>

          <form onSubmit={submit} className="mt-10 space-y-6" data-testid="login-form">
            <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
              <Mail size={16} className="text-[#9D84B7] mr-3" />
              <input
                data-testid="login-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
                className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
              />
            </div>
            <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
              <Lock size={16} className="text-[#9D84B7] mr-3" />
              <input
                data-testid="login-password-input"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
              />
            </div>

            {error && (
              <div
                data-testid="login-error"
                className="bg-[#FAF0F0] border border-[#E8C8C8] text-[#7A2222] text-sm px-4 py-3"
              >
                {error}
              </div>
            )}

            <button
              data-testid="login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-3 bg-[#1A1523] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors duration-500 disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign in"}
              {!loading && <ArrowUpRight size={14} />}
            </button>

            <div className="flex items-center justify-between text-xs">
              <Link
                to="/forgot-password"
                data-testid="login-forgot-link"
                className="text-[#7B5C9D] hover:text-[#1A1523] transition-colors tracking-wide"
              >
                Forgot password?
              </Link>
              <Link
                to="/register"
                data-testid="login-register-link"
                className="text-[#1A1523] hover:text-[#7B5C9D] transition-colors tracking-wide"
              >
                Create account →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
