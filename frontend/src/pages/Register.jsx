import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Mail, Lock, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await register(form.email.trim(), form.password, form.name.trim());
    setLoading(false);
    if (res.ok) {
      toast.success("Welcome to StyleMate", { description: "Let's tailor your taste." });
      navigate("/onboarding");
    } else {
      setError(res.error);
    }
  };

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <main
      data-testid="register-page"
      className="min-h-screen grid lg:grid-cols-2 bg-white"
    >
      <div className="hidden lg:block relative overflow-hidden bg-[#1A1523]">
        <img
          src="https://images.pexels.com/photos/20089367/pexels-photo-20089367.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=900"
          alt="StyleMate"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1523]/60 via-transparent to-[#7B5C9D]/30" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#C6B0E2] mb-4">
            New Member
          </div>
          <h2 className="font-serif text-4xl leading-tight">
            A wardrobe that <em className="italic text-[#C6B0E2]">learns your taste.</em>
          </h2>
        </div>
      </div>

      <div className="flex flex-col justify-center px-8 sm:px-16 py-16 relative">
        <Link
          to="/"
          data-testid="register-back-home"
          className="absolute top-8 left-8 sm:left-16 text-xs tracking-[0.25em] uppercase text-[#4A4553] hover:text-[#1A1523] transition-colors"
        >
          ← StyleMate
        </Link>

        <div className="max-w-md w-full mx-auto">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-4">
            Begin
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1523] leading-tight">
            Create account.
          </h1>
          <p className="mt-3 text-[#4A4553]">A two-minute conversation, then your first edit.</p>

          <form onSubmit={submit} className="mt-10 space-y-6" data-testid="register-form">
            <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
              <User size={16} className="text-[#9D84B7] mr-3" />
              <input
                data-testid="register-name-input"
                required
                value={form.name}
                onChange={onChange("name")}
                placeholder="full name"
                className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
              />
            </div>
            <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
              <Mail size={16} className="text-[#9D84B7] mr-3" />
              <input
                data-testid="register-email-input"
                type="email"
                required
                value={form.email}
                onChange={onChange("email")}
                placeholder="email"
                className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
              />
            </div>
            <div className="flex items-center border-b border-[#E8E2F0] focus-within:border-[#1A1523] transition-colors">
              <Lock size={16} className="text-[#9D84B7] mr-3" />
              <input
                data-testid="register-password-input"
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={onChange("password")}
                placeholder="password (min 6 characters)"
                className="flex-1 bg-transparent py-3 text-sm text-[#1A1523] placeholder-[#9D84B7]/60 focus:outline-none"
              />
            </div>

            {error && (
              <div
                data-testid="register-error"
                className="bg-[#FAF0F0] border border-[#E8C8C8] text-[#7A2222] text-sm px-4 py-3"
              >
                {error}
              </div>
            )}

            <button
              data-testid="register-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-3 bg-[#1A1523] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors duration-500 disabled:opacity-50"
            >
              {loading ? "Creating…" : "Create account"}
              {!loading && <ArrowUpRight size={14} />}
            </button>

            <p className="text-xs text-[#4A4553] text-center">
              Already a member?{" "}
              <Link
                to="/login"
                data-testid="register-login-link"
                className="text-[#1A1523] hover:text-[#7B5C9D] underline underline-offset-4"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
