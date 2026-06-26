import { useState } from "react";
import { Sparkles, ArrowUpRight, RefreshCw } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
import { toast } from "sonner";
import AppNavbar from "@/components/AppNavbar";
import OutfitCard from "@/components/OutfitCard";
import { useAuth } from "@/contexts/AuthContext";

const OPTIONS = {
  gender: ["Female", "Male", "Non-binary"],
  body_type: ["Slim", "Petite", "Athletic", "Pear", "Apple", "Rectangle", "Hourglass", "Plus Size"],
  skin_tone: ["Fair", "Light", "Medium", "Olive", "Tan", "Deep", "Dark"],
  occasion: [
    "Casual", "College", "Office", "Interview", "Date", "Wedding", "Party",
    "Festival", "Travel", "Vacation", "Beach", "Gym", "Traditional", "Formal",
    "Business Meeting", "Birthday", "Night Out",
  ],
  weather: ["Summer", "Winter", "Rainy", "Autumn", "Spring"],
  budget: ["Under ₹2,000", "₹2,000 – ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹25,000", "₹25,000+"],
  preferred_style: [
    "Minimalist", "Streetwear", "Bohemian", "Classic", "Y2K", "Romantic",
    "Edgy", "Preppy", "Traditional / Ethnic", "Athleisure",
  ],
};
const COLOR_OPTIONS = [
  "Ivory", "Black", "Charcoal", "Beige", "Camel", "Lavender", "Sage", "Olive",
  "Burgundy", "Rust", "Powder Blue", "Navy", "Blush", "Emerald", "Mustard",
];

export default function Stylist() {
  const { user } = useAuth();
  const p = user?.profile || {};
  const [form, setForm] = useState({
    gender: p.gender || "",
    age: p.age || "",
    body_type: p.body_type || "",
    skin_tone: p.skin_tone || "",
    occasion: "",
    weather: "",
    budget: p.budget || "",
    favorite_colors: p.favorite_colors || [],
    preferred_style: p.preferred_style || "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const setField = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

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
      if (data.image_data) {
        toast.success("Your edit is ready");
      } else if (data.image_error) {
        toast.warning("Outfit ready — image render failed", {
          description: "Tap 'Render image' on the card to try again.",
        });
      } else {
        toast.success("Outfit ready");
      }
      setTimeout(() => {
        document.getElementById("stylist-result")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
      toast.error("Could not generate outfit");
    } finally {
      setLoading(false);
    }
  };

  const required = (k) => !!form[k];
  const canSubmit =
    required("gender") &&
    required("body_type") &&
    required("skin_tone") &&
    required("occasion") &&
    required("weather") &&
    required("budget") &&
    required("preferred_style");

  return (
    <div data-testid="stylist-page" className="min-h-screen bg-[#FAF9FC]">
      <AppNavbar />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-[#9D84B7]" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7]">
            AI Stylist
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1523] leading-tight">
          Compose your <em className="italic text-[#7B5C9D]">next look.</em>
        </h1>
        <p className="mt-4 text-[#4A4553] max-w-2xl">
          Answer a few quiet questions. We&rsquo;ll sketch an outfit and render
          it on a model — premium, considered, yours.
        </p>

        <form
          onSubmit={submit}
          data-testid="stylist-form"
          className="mt-12 bg-white border border-[#E8E2F0] p-8 sm:p-12 space-y-10"
        >
          <Row label="Gender" testid="gender">
            <Pills options={OPTIONS.gender} value={form.gender} onChange={setField("gender")} name="gender" />
          </Row>
          <Row label="Age (optional)" testid="age">
            <input
              data-testid="stylist-age-input"
              type="number"
              min="10"
              max="100"
              value={form.age}
              onChange={(e) => setField("age")(e.target.value)}
              className="bg-transparent border-b border-[#E8E2F0] focus:border-[#1A1523] py-2 text-[#1A1523] focus:outline-none w-32"
              placeholder="e.g. 28"
            />
          </Row>
          <Row label="Body Type" testid="body-type">
            <Pills options={OPTIONS.body_type} value={form.body_type} onChange={setField("body_type")} name="body_type" />
          </Row>
          <Row label="Skin Tone" testid="skin-tone">
            <Pills options={OPTIONS.skin_tone} value={form.skin_tone} onChange={setField("skin_tone")} name="skin_tone" />
          </Row>
          <Row label="Occasion" testid="occasion">
            <Pills options={OPTIONS.occasion} value={form.occasion} onChange={setField("occasion")} name="occasion" />
          </Row>
          <Row label="Weather" testid="weather">
            <Pills options={OPTIONS.weather} value={form.weather} onChange={setField("weather")} name="weather" />
          </Row>
          <Row label="Budget" testid="budget">
            <Pills options={OPTIONS.budget} value={form.budget} onChange={setField("budget")} name="budget" />
          </Row>
          <Row label="Preferred Style" testid="preferred-style">
            <Pills options={OPTIONS.preferred_style} value={form.preferred_style} onChange={setField("preferred_style")} name="preferred_style" />
          </Row>
          <Row label="Favorite Colors" testid="colors">
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((c) => {
                const active = form.favorite_colors.includes(c);
                return (
                  <button
                    type="button"
                    key={c}
                    data-testid={`stylist-color-${c.toLowerCase()}`}
                    onClick={() => toggleColor(c)}
                    className={`px-4 py-2 text-xs tracking-wide border transition-colors ${
                      active
                        ? "bg-[#1A1523] text-white border-[#1A1523]"
                        : "bg-transparent text-[#1A1523] border-[#E8E2F0] hover:border-[#1A1523]"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </Row>

          {error && (
            <div data-testid="stylist-error" className="bg-[#FAF0F0] border border-[#E8C8C8] text-[#7A2222] text-sm px-4 py-3">
              {error}
            </div>
          )}

          <div className="pt-4 border-t border-[#E8E2F0] flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-[#4A4553]">
              {canSubmit ? "Ready to render" : "Complete required fields"}
            </p>
            <button
              data-testid="stylist-submit-btn"
              disabled={!canSubmit || loading}
              type="submit"
              className="inline-flex items-center gap-3 bg-[#1A1523] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors duration-500 disabled:opacity-40"
            >
              {loading ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Composing your look…
                </>
              ) : (
                <>
                  <Sparkles size={14} />
                  Generate Outfit
                  <ArrowUpRight size={14} />
                </>
              )}
            </button>
          </div>
        </form>

        {loading && (
          <div data-testid="stylist-loading" className="mt-12 bg-white border border-[#E8E2F0] p-12 text-center">
            <div className="inline-flex items-center gap-3 text-[#7B5C9D]">
              <div className="w-2 h-2 rounded-full bg-[#9D84B7] animate-pulse" />
              <span className="text-xs uppercase tracking-[0.3em]">
                Sketching silhouette · selecting fabric · rendering model
              </span>
            </div>
            <p className="mt-4 text-sm text-[#4A4553]">
              Composing your edit and rendering the photoshoot. This usually takes 30–60 seconds.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2 max-w-lg mx-auto">
              {["Writing the brief", "Choosing fabrics", "Rendering on model"].map((t, i) => (
                <div
                  key={t}
                  className="text-[10px] uppercase tracking-[0.2em] text-[#9D84B7] py-2 border-t border-[#E8E2F0]"
                  style={{ animation: `fadeUp 0.6s ${i * 200}ms both` }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        )}

        {result && (
          <div id="stylist-result" className="mt-12 animate-fade-up">
            <OutfitCard outfit={result} onChange={(updated) => updated && setResult(updated)} />
          </div>
        )}
      </section>
    </div>
  );
}

const Row = ({ label, testid, children }) => (
  <div data-testid={`stylist-row-${testid}`} className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
    <div className="md:col-span-1">
      <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">{label}</div>
    </div>
    <div className="md:col-span-3">{children}</div>
  </div>
);

const Pills = ({ options, value, onChange, name }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((o) => {
      const active = value === o;
      return (
        <button
          type="button"
          key={o}
          data-testid={`stylist-${name}-${o.toLowerCase().replace(/[^a-z]+/g, "-")}`}
          onClick={() => onChange(o)}
          className={`px-4 py-2 text-xs tracking-wide border transition-colors ${
            active
              ? "bg-[#1A1523] text-white border-[#1A1523]"
              : "bg-transparent text-[#1A1523] border-[#E8E2F0] hover:border-[#1A1523]"
          }`}
        >
          {o}
        </button>
      );
    })}
  </div>
);
