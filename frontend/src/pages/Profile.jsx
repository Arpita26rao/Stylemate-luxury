import { useState, useEffect } from "react";
import { ArrowRight, User } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const OPTS = {
  gender: [
    { label: "Female", emoji: "👩" },
    { label: "Male", emoji: "👨" },
    { label: "Non-binary", emoji: "🌈" },
  ],
  body_type: [
    { label: "Slim", emoji: "🧍" }, { label: "Petite", emoji: "🌷" },
    { label: "Athletic", emoji: "🏃" }, { label: "Pear", emoji: "🍐" },
    { label: "Apple", emoji: "🍎" }, { label: "Rectangle", emoji: "▭" },
    { label: "Hourglass", emoji: "⏳" }, { label: "Plus Size", emoji: "💗" },
  ],
  skin_tone: [
    { label: "Fair", color: "#FCE7C8" }, { label: "Light", color: "#F3D5B0" },
    { label: "Medium", color: "#D4A276" }, { label: "Olive", color: "#B08C5A" },
    { label: "Tan", color: "#8A5A3B" }, { label: "Deep", color: "#5A3825" },
    { label: "Dark", color: "#3D2418" },
  ],
  preferred_style: [
    { label: "Minimalist", emoji: "⚪" }, { label: "Streetwear", emoji: "🧢" },
    { label: "Bohemian", emoji: "🌻" }, { label: "Classic", emoji: "🎩" },
    { label: "Y2K", emoji: "💿" }, { label: "Romantic", emoji: "🌹" },
    { label: "Edgy", emoji: "⚡" }, { label: "Preppy", emoji: "📚" },
    { label: "Traditional / Ethnic", emoji: "🪷" }, { label: "Athleisure", emoji: "🏋️" },
  ],
  budget: [
    { label: "Under ₹2,000", emoji: "💸" }, { label: "₹2,000 – ₹5,000", emoji: "💵" },
    { label: "₹5,000 – ₹10,000", emoji: "💰" }, { label: "₹10,000 – ₹25,000", emoji: "💎" },
    { label: "₹25,000+", emoji: "👑" },
  ],
};
const COLORS_LIST = ["Ivory", "Black", "Beige", "Camel", "Lavender", "Sage", "Olive", "Burgundy", "Rust", "Powder Blue", "Navy", "Blush", "Emerald", "Mustard", "Pink"];

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const p = user?.profile || {};
  const [form, setForm] = useState(buildForm(user, p));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(buildForm(user, user?.profile || {}));
  }, [user]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleColor = (c) =>
    setForm((f) => ({
      ...f,
      favorite_colors: f.favorite_colors.includes(c)
        ? f.favorite_colors.filter((x) => x !== c)
        : [...f.favorite_colors, c],
    }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.put("/users/me", {
        ...form,
        age: form.age ? Number(form.age) : null,
        height_cm: form.height_cm ? Number(form.height_cm) : null,
        weight_kg: form.weight_kg ? Number(form.weight_kg) : null,
      });
      await refreshUser();
      toast.success("Profile updated 💜");
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div data-testid="profile-page" className="min-h-screen bg-gradient-to-br from-purple-50/40 via-white to-pink-50/40">
      <AppNavbar />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand-gradient flex items-center justify-center shadow-md">
            <User size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl text-gray-900">Your profile</h1>
            <p className="text-sm text-gray-600">Sharper details = sharper outfits.</p>
          </div>
        </div>

        <form onSubmit={save} data-testid="profile-form" className="bg-white rounded-3xl border border-purple-100 p-6 sm:p-8 space-y-7 shadow-lg shadow-purple-50">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField label="Name" testid="name" value={form.name} onChange={(v) => set("name", v)} />
            <TextField label="Age" testid="age" type="number" value={form.age} onChange={(v) => set("age", v)} />
            <TextField label="Height (cm)" testid="height" type="number" value={form.height_cm} onChange={(v) => set("height_cm", v)} />
            <TextField label="Weight (kg)" testid="weight" type="number" value={form.weight_kg} onChange={(v) => set("weight_kg", v)} />
          </div>

          <Section title="Gender">
            <Cards options={OPTS.gender} value={form.gender} onChange={(v) => set("gender", v)} name="gender" />
          </Section>

          <Section title="Body type">
            <Cards options={OPTS.body_type} value={form.body_type} onChange={(v) => set("body_type", v)} name="body_type" />
          </Section>

          <Section title="Skin tone">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
              {OPTS.skin_tone.map((s) => {
                const active = form.skin_tone === s.label;
                return (
                  <button
                    type="button"
                    key={s.label}
                    data-testid={`profile-skin_tone-${s.label.toLowerCase()}`}
                    onClick={() => set("skin_tone", s.label)}
                    className={`p-3 rounded-2xl border-2 transition-all text-xs font-medium ${
                      active ? "border-purple-500 bg-purple-50 shadow-md" : "border-purple-100 bg-white"
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full mx-auto mb-2 shadow-inner" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </Section>

          <Section title="Preferred style">
            <Cards options={OPTS.preferred_style} value={form.preferred_style} onChange={(v) => set("preferred_style", v)} name="preferred_style" />
          </Section>

          <Section title="Budget">
            <Cards options={OPTS.budget} value={form.budget} onChange={(v) => set("budget", v)} name="budget" />
          </Section>

          <Section title="Favourite colours">
            <div className="flex flex-wrap gap-2">
              {COLORS_LIST.map((c) => {
                const active = form.favorite_colors.includes(c);
                return (
                  <button
                    type="button"
                    key={c}
                    data-testid={`profile-color-${c.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => toggleColor(c)}
                    className={`px-4 py-2 rounded-full border-2 text-sm transition-all ${
                      active ? "border-purple-500 bg-purple-50 font-semibold text-purple-700" : "border-purple-100 bg-white text-gray-700"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </Section>

          {error && (
            <div data-testid="profile-error" className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl px-5 py-3">
              {error}
            </div>
          )}

          <button
            data-testid="profile-save-btn"
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-brand-gradient text-white font-semibold px-7 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
            <ArrowRight size={16} />
          </button>
        </form>
      </section>
    </div>
  );
}

function buildForm(user, p) {
  return {
    name: user?.name || "",
    age: p.age || "",
    gender: p.gender || "",
    height_cm: p.height_cm || "",
    weight_kg: p.weight_kg || "",
    skin_tone: p.skin_tone || "",
    body_type: p.body_type || "",
    preferred_style: p.preferred_style || "",
    favorite_colors: p.favorite_colors || [],
    budget: p.budget || "",
  };
}

const Section = ({ title, children }) => (
  <div>
    <div className="text-sm font-semibold text-gray-900 mb-3">{title}</div>
    {children}
  </div>
);

const TextField = ({ label, testid, type = "text", value, onChange }) => (
  <div>
    <div className="text-sm font-semibold text-gray-900 mb-2">{label}</div>
    <input
      data-testid={`profile-input-${testid}`}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 bg-purple-50/50 border border-purple-100 rounded-2xl text-gray-900 focus:outline-none focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all text-sm"
    />
  </div>
);

const Cards = ({ options, value, onChange, name }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
    {options.map((o) => {
      const active = value === o.label;
      return (
        <button
          type="button"
          key={o.label}
          data-testid={`profile-${name}-${o.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
          onClick={() => onChange(o.label)}
          className={`p-3 rounded-2xl border-2 transition-all text-left ${
            active ? "border-purple-500 bg-purple-50 shadow-md" : "border-purple-100 hover:border-purple-300 bg-white"
          }`}
        >
          <div className="text-xl mb-1">{o.emoji}</div>
          <div className={`text-xs font-medium ${active ? "text-purple-700" : "text-gray-700"}`}>
            {o.label}
          </div>
        </button>
      );
    })}
  </div>
);
