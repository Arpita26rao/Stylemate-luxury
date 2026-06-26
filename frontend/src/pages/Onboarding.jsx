import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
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
const COLORS_LIST = ["Ivory", "Black", "Beige", "Lavender", "Sage", "Burgundy", "Rust", "Navy", "Blush", "Emerald", "Mustard", "Pink"];

const STEPS = [
  { title: "About you", subtitle: "Help us understand your basics.", fields: ["gender", "age", "body_type", "skin_tone"] },
  { title: "Your aesthetic", subtitle: "How do you love to dress?", fields: ["preferred_style", "favorite_colors"] },
  { title: "Your budget", subtitle: "We'll dress you within your means.", fields: ["budget"] },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    gender: "", age: "", body_type: "", skin_tone: "",
    preferred_style: "", favorite_colors: [], budget: "",
  });
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const toggleColor = (c) =>
    setData((d) => ({
      ...d,
      favorite_colors: d.favorite_colors.includes(c)
        ? d.favorite_colors.filter((x) => x !== c)
        : [...d.favorite_colors, c],
    }));

  const next = async () => {
    if (step < STEPS.length - 1) return setStep(step + 1);
    setSaving(true);
    try {
      await api.put("/users/me", {
        ...data,
        age: data.age ? Number(data.age) : null,
        onboarding_complete: true,
      });
      await refreshUser();
      toast.success("All set! Let's generate your first outfit ✨");
      navigate("/stylist");
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || e.message);
    } finally {
      setSaving(false);
    }
  };

  const skip = async () => {
    await api.put("/users/me", { onboarding_complete: true });
    await refreshUser();
    navigate("/dashboard");
  };

  const cur = STEPS[step];

  return (
    <main data-testid="onboarding-page" className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-3xl w-full">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          {STEPS.map((_, i) => (
            <div
              key={i}
              data-testid={`onboarding-step-${i}`}
              className={`h-2 rounded-full transition-all duration-500 ${i <= step ? "w-12 bg-brand-gradient" : "w-6 bg-purple-200"}`}
            />
          ))}
          <span className="ml-3 text-xs font-semibold text-purple-700">
            {step + 1} / {STEPS.length}
          </span>
        </div>

        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-brand-gradient flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-200">
            <Sparkles size={22} className="text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900">{cur.title}</h1>
          <p className="mt-2 text-gray-600">{cur.subtitle}</p>
        </div>

        <div className="bg-white rounded-3xl border border-purple-100 p-6 sm:p-8 space-y-6 shadow-xl shadow-purple-100">
          {cur.fields.includes("gender") && (
            <Field label="Gender">
              <Cards options={OPTS.gender} value={data.gender} onChange={(v) => set("gender", v)} name="gender" />
            </Field>
          )}
          {cur.fields.includes("age") && (
            <Field label="Age (optional)">
              <input
                data-testid="onboarding-age-input"
                type="number" min="10" max="100"
                value={data.age}
                onChange={(e) => set("age", e.target.value)}
                className="w-32 px-4 py-3 bg-purple-50/50 border border-purple-100 rounded-2xl focus:outline-none focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                placeholder="e.g. 28"
              />
            </Field>
          )}
          {cur.fields.includes("body_type") && (
            <Field label="Body type">
              <Cards options={OPTS.body_type} value={data.body_type} onChange={(v) => set("body_type", v)} name="body_type" />
            </Field>
          )}
          {cur.fields.includes("skin_tone") && (
            <Field label="Skin tone">
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {OPTS.skin_tone.map((s) => {
                  const active = data.skin_tone === s.label;
                  return (
                    <button
                      type="button"
                      key={s.label}
                      data-testid={`onboarding-skin_tone-${s.label.toLowerCase()}`}
                      onClick={() => set("skin_tone", s.label)}
                      className={`p-3 rounded-2xl border-2 text-xs font-medium ${active ? "border-purple-500 bg-purple-50" : "border-purple-100 bg-white"}`}
                    >
                      <div className="w-8 h-8 rounded-full mx-auto mb-2 shadow-inner" style={{ backgroundColor: s.color }} />
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </Field>
          )}
          {cur.fields.includes("preferred_style") && (
            <Field label="Preferred style">
              <Cards options={OPTS.preferred_style} value={data.preferred_style} onChange={(v) => set("preferred_style", v)} name="preferred_style" />
            </Field>
          )}
          {cur.fields.includes("favorite_colors") && (
            <Field label="Favourite colours">
              <div className="flex flex-wrap gap-2">
                {COLORS_LIST.map((c) => {
                  const active = data.favorite_colors.includes(c);
                  return (
                    <button
                      type="button"
                      key={c}
                      data-testid={`onboarding-color-${c.toLowerCase()}`}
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
            </Field>
          )}
          {cur.fields.includes("budget") && (
            <Field label="Per-outfit budget">
              <Cards options={OPTS.budget} value={data.budget} onChange={(v) => set("budget", v)} name="budget" />
            </Field>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button data-testid="onboarding-skip-btn" onClick={skip} className="text-sm font-medium text-gray-500 hover:text-purple-600">
            Skip for now
          </button>
          <button
            data-testid="onboarding-next-btn"
            onClick={next}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-brand-gradient text-white font-semibold px-7 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            {saving ? "Saving…" : step === STEPS.length - 1 ? "Finish ✨" : "Continue"}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </main>
  );
}

const Field = ({ label, children }) => (
  <div>
    <div className="text-sm font-semibold text-gray-900 mb-3">{label}</div>
    {children}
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
          data-testid={`onboarding-${name}-${o.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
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
