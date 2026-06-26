import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, Sparkles } from "lucide-react";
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
      toast.success("Welcome to StyleMate ✨", { description: "Let's set up your style profile." });
      navigate("/onboarding");
    } else {
      setError(res.error);
    }
  };

  const set = (k) => (v) => setForm({ ...form, [k]: v });

  return (
    <main data-testid="register-page" className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center px-4 py-8">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-200 rounded-full opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 left-0 w-96 h-96 bg-pink-200 rounded-full opacity-40 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-xl shadow-purple-100 p-8 sm:p-10">
        <Link to="/" data-testid="register-back-home" className="inline-flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-md">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl text-gray-900">
            Style<span className="text-brand-gradient">Mate</span>
          </span>
        </Link>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900">
          Create your account ✨
        </h1>
        <p className="mt-2 text-gray-600">Free to start. No credit card needed.</p>

        <form onSubmit={submit} data-testid="register-form" className="mt-7 space-y-4">
          <Input icon={User} testid="register-name-input" required value={form.name} onChange={set("name")} placeholder="Full name" />
          <Input icon={Mail} testid="register-email-input" type="email" required value={form.email} onChange={set("email")} placeholder="Email address" />
          <Input icon={Lock} testid="register-password-input" type="password" required minLength={6} value={form.password} onChange={set("password")} placeholder="Password (min 6 characters)" />

          {error && (
            <div data-testid="register-error" className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <button
            data-testid="register-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-gradient text-white font-semibold py-3.5 rounded-full shadow-lg shadow-purple-200 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            {loading ? "Creating…" : "Create Free Account"}
            {!loading && <ArrowRight size={16} />}
          </button>

          <p className="text-center text-sm text-gray-600 pt-1">
            Already a member?{" "}
            <Link to="/login" data-testid="register-login-link" className="text-purple-600 hover:text-purple-700 font-semibold">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

const Input = ({ icon: Icon, testid, ...props }) => (
  <div className="relative">
    <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
    <input
      data-testid={testid}
      {...props}
      onChange={(e) => props.onChange(e.target.value)}
      className="w-full pl-12 pr-4 py-3.5 bg-purple-50/50 border border-purple-100 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all"
    />
  </div>
);
