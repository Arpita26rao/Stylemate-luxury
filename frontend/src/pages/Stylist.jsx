import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Sparkles, ArrowRight, RefreshCw, Calendar, Cloud, User, Palette, Wallet, Heart } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
import { toast } from "sonner";
import AppNavbar from "@/components/AppNavbar";
import OutfitCard from "@/components/OutfitCard";
import { useAuth } from "@/contexts/AuthContext";

const OCCASIONS = [
  { label: "Date", emoji: "❤️" },
  { label: "Office", emoji: "💼" },
  { label: "Wedding", emoji: "👰" },
  { label: "Party", emoji: "🎉" },
  { label: "College", emoji: "🎓" },
  { label: "Travel", emoji: "✈️" },
  { label: "Festival", emoji: "🪔" },
  { label: "Gym", emoji: "💪" },
  { label: "Casual", emoji: "👕" },
  { label: "Interview", emoji: "🤝" },
  { label: "Vacation", emoji: "🏖️" },
  { label: "Beach", emoji: "🌊" },
  { label: "Traditional", emoji: "🪷" },
  { label: "Formal", emoji: "👔" },
  { label: "Business Meeting", emoji: "📊" },
  { label: "Birthday", emoji: "🎂" },
  { label: "Night Out", emoji: "🌙" },
];
const WEATHER = [
  { label: "Summer", emoji: "☀️" },
  { label: "Winter", emoji: "❄️" },
  { label: "Rainy", emoji: "🌧️" },
  { label: "Autumn", emoji: "🍂" },
  { label: "Spring", emoji: "🌸" },
];
const BODY = [
  { label: "Slim", emoji: "🧍" },
  { label: "Petite", emoji: "🌷" },
  { label: "Athletic", emoji: "🏃" },
  { label: "Pear", emoji: "🍐" },
  { label: "Apple", emoji: "🍎" },
  { label: "Rectangle", emoji: "▭" },
  { label: "Hourglass", emoji: "⏳" },
  { label: "Plus Size", emoji: "💗" },
];
const SKIN = [
  { label: "Fair", color: "#FCE7C8" },
  { label: "Light", color: "#F3D5B0" },
  { label: "Medium", color: "#D4A276" },
  { label: "Olive", color: "#B08C5A" },
  { label: "Tan", color: "#8A5A3B" },
  { label: "Deep", color: "#5A3825" },
  { label: "Dark", color: "#3D2418" },
];
const BUDGETS = [
  { label: "Under ₹2,000", emoji: "💸" },
  { label: "₹2,000 – ₹5,000", emoji: "💵" },
  { label: "₹5,000 – ₹10,000", emoji: "💰" },
  { label: "₹10,000 – ₹25,000", emoji: "💎" },
  { label: "₹25,000+", emoji: "👑" },
];
const STYLES = [
  { label: "Minimalist", emoji: "⚪" },
  { label: "Streetwear", emoji: "🧢" },
  { label: "Bohemian", emoji: "🌻" },
  { label: "Classic", emoji: "🎩" },
  { label: "Y2K", emoji: "💿" },
  { label: "Romantic", emoji: "🌹" },
  { label: "Edgy", emoji: "⚡" },
  { label: "Preppy", emoji: "📚" },
  { label: "Traditional / Ethnic", emoji: "🪷" },
  { label: "Athleisure", emoji: "🏋️" },
];
const COLORS_LIST = [
  { label: "Ivory", hex: "#F5F5DC" },
  { label: "Black", hex: "#1F2937" },
  { label: "Beige", hex: "#D4B996" },
  { label: "Camel", hex: "#C19A6B" },
  { label: "Lavender", hex: "#C4B5FD" },
  { label: "Sage", hex: "#A9C9A4" },
  { label: "Olive", hex: "#808000" },
  { label: "Burgundy", hex: "#7B1F2B" },
  { label: "Rust", hex: "#B7410E" },
  { label: "Powder Blue", hex: "#B0E0E6" },
  { label: "Navy", hex: "#1E3A8A" },
  { label: "Blush", hex: "#F4C2C2" },
  { label: "Emerald", hex: "#10B981" },
  { label: "Mustard", hex: "#D4A017" },
  { label: "Pink", hex: "#EC4899" },
];
const GENDERS = [
  { label: "Female", emoji: "👩" },
  { label: "Male", emoji: "👨" },
  { label: "Non-binary", emoji: "🌈" },
];

export default function Stylist() {
  const location = useLocation();
  const { user } = useAuth();
  const p = user?.profile || {};
  const [form, setForm] = useState({
    gender: p.gender || "",
    age: p.age || "",
    body_type: p.body_type || "",
    skin_tone: p.skin_tone || "",
    occasion: location.state?.occasion || "",
    weather: "",
    budget: p.budget || "",
    favorite_colors: p.favorite_colors || [],
    preferred_style: p.preferred_style || "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleColor = (c) =>
    setForm((f) => ({
      ...f,
      favorite_colors: f.favorite_colors.includes(c)
        ? f.favorite_colors.filter((x) => x !== c)
        : [...f.favorite_colors, c],
    }));

  const submit = async (e) => {
    e?.preventDefault();
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const { data } = await api.post("/stylist/recommend", {
        ...form,
        age: form.age ? Number(form.age) : null,
        generate_image: true,
      });
      setResult(data);
      if (data.image_data) toast.success("Your outfit is ready ✨");
      else if (data.image_error) toast.warning("Outfit ready — image failed", { description: "Tap 'Render image' to retry." });
      else toast.success("Outfit ready");
      setTimeout(() => document.getElementById("stylist-result")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
      toast.error("Could not generate outfit");
    } finally {
      setLoading(false);
    }
  };

  const canSubmit = ["gender", "body_type", "skin_tone", "occasion", "weather", "budget", "preferred_style"].every((k) => !!form[k]);

  return (
    <div data-testid="stylist-page" className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-pink-50/50">
      <AppNavbar />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-4">
            <Sparkles size={12} />
            AI Stylist
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-tight">
            Let&rsquo;s find your{" "}
            <span className="text-brand-gradient">perfect outfit</span>
          </h1>
          <p className="mt-3 text-gray-600">Pick a few options. We&rsquo;ll do the rest.</p>
        </div>

        <form onSubmit={submit} data-testid="stylist-form" className="space-y-6">
          <Section icon={User} title="Gender" testid="gender" color="purple">
            <CardGrid options={GENDERS} value={form.gender} onChange={set("gender")} name="gender" small />
          </Section>

          <Section icon={Calendar} title="Occasion" testid="occasion" color="pink">
            <CardGrid options={OCCASIONS} value={form.occasion} onChange={set("occasion")} name="occasion" />
          </Section>

          <Section icon={Cloud} title="Weather" testid="weather" color="blue">
            <CardGrid options={WEATHER} value={form.weather} onChange={set("weather")} name="weather" small />
          </Section>

          <Section icon={User} title="Body type" testid="body-type" color="rose">
            <CardGrid options={BODY} value={form.body_type} onChange={set("body_type")} name="body_type" small />
          </Section>

          <Section icon={Palette} title="Skin tone" testid="skin-tone" color="amber">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2 sm:gap-3">
              {SKIN.map((s) => {
                const active = form.skin_tone === s.label;
                return (
                  <button
                    type="button"
                    key={s.label}
                    data-testid={`stylist-skin_tone-${s.label.toLowerCase()}`}
                    onClick={() => set("skin_tone")(s.label)}
                    className={`p-3 sm:p-4 rounded-2xl border-2 transition-all text-sm font-medium ${
                      active
                        ? "border-purple-500 bg-purple-50 shadow-md scale-105"
                        : "border-purple-100 hover:border-purple-300 bg-white"
                    }`}
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full mx-auto mb-2 shadow-inner" style={{ backgroundColor: s.color }} />
                    <div className="text-gray-700 text-xs sm:text-sm">{s.label}</div>
                  </button>
                );
              })}
            </div>
          </Section>

          <Section icon={Wallet} title="Budget" testid="budget" color="emerald">
            <CardGrid options={BUDGETS} value={form.budget} onChange={set("budget")} name="budget" small />
          </Section>

          <Section icon={Sparkles} title="Style" testid="preferred-style" color="purple">
            <CardGrid options={STYLES} value={form.preferred_style} onChange={set("preferred_style")} name="preferred_style" small />
          </Section>

          <Section icon={Heart} title="Favourite colours (optional)" testid="colors" color="pink">
            <div className="flex flex-wrap gap-2">
              {COLORS_LIST.map((c) => {
                const active = form.favorite_colors.includes(c.label);
                return (
                  <button
                    type="button"
                    key={c.label}
                    data-testid={`stylist-color-${c.label.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => toggleColor(c.label)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all text-sm ${
                      active
                        ? "border-purple-500 bg-purple-50 font-semibold text-purple-700"
                        : "border-purple-100 hover:border-purple-300 bg-white text-gray-700"
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: c.hex }} />
                    {c.label}
                  </button>
                );
              })}
            </div>
          </Section>

          {error && (
            <div data-testid="stylist-error" className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl px-5 py-4">
              {error}
            </div>
          )}

          <div className="sticky bottom-4 z-30 pt-2">
            <div className="bg-white rounded-2xl shadow-xl shadow-purple-200 border border-purple-100 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-sm text-gray-600 font-medium">
                {canSubmit ? "✅ Ready to generate!" : "👆 Pick all required options above"}
              </p>
              <button
                data-testid="stylist-submit-btn"
                disabled={!canSubmit || loading}
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-gradient text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-purple-200 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-lg"
              >
                {loading ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Generate Outfit
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {loading && (
          <div data-testid="stylist-loading" className="mt-8 bg-white rounded-3xl border border-purple-100 p-10 text-center shadow-lg shadow-purple-100">
            <div className="w-14 h-14 rounded-2xl bg-brand-gradient flex items-center justify-center mx-auto mb-5 animate-pulse shadow-lg shadow-purple-200">
              <Sparkles size={22} className="text-white" />
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900">Composing your look ✨</h3>
            <p className="mt-2 text-gray-600">Usually takes 30–60 seconds. Sketching, picking fabrics, rendering on a model.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {["Writing the brief", "Picking colours", "Rendering image"].map((t, i) => (
                <span key={t} className="px-4 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium" style={{ animation: `fadeUp 0.5s ${i * 200}ms both` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {result && (
          <div id="stylist-result" className="mt-8 animate-fade-up">
            <OutfitCard outfit={result} onChange={(updated) => updated && setResult(updated)} />
          </div>
        )}
      </section>
    </div>
  );
}

const SECTION_COLOR = {
  purple: { bg: "bg-purple-100", text: "text-purple-600" },
  pink: { bg: "bg-pink-100", text: "text-pink-600" },
  blue: { bg: "bg-blue-100", text: "text-blue-600" },
  rose: { bg: "bg-rose-100", text: "text-rose-600" },
  amber: { bg: "bg-amber-100", text: "text-amber-600" },
  emerald: { bg: "bg-emerald-100", text: "text-emerald-600" },
};

const Section = ({ icon: Icon, title, testid, color, children }) => {
  const c = SECTION_COLOR[color] || SECTION_COLOR.purple;
  return (
    <div data-testid={`stylist-row-${testid}`} className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center`}>
          <Icon size={18} className={c.text} />
        </div>
        <h3 className="font-display font-semibold text-base sm:text-lg text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );
};

const CardGrid = ({ options, value, onChange, name, small }) => (
  <div className={`grid gap-2 sm:gap-3 ${small ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"}`}>
    {options.map((o) => {
      const active = value === o.label;
      return (
        <button
          type="button"
          key={o.label}
          data-testid={`stylist-${name}-${o.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
          onClick={() => onChange(o.label)}
          className={`relative p-3 sm:p-4 rounded-2xl border-2 transition-all text-left ${
            active
              ? "border-purple-500 bg-purple-50 shadow-md scale-[1.02]"
              : "border-purple-100 hover:border-purple-300 bg-white hover:-translate-y-0.5"
          }`}
        >
          <div className="text-2xl mb-1.5">{o.emoji}</div>
          <div className={`text-xs sm:text-sm font-medium ${active ? "text-purple-700" : "text-gray-700"}`}>
            {o.label}
          </div>
        </button>
      );
    })}
  </div>
);
