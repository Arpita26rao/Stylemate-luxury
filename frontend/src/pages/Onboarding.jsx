import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const STEPS = [
  {
    title: "Tell us about you",
    subtitle: "The basics — body, age, gender.",
    fields: ["gender", "age", "body_type", "skin_tone"],
  },
  {
    title: "Your aesthetic",
    subtitle: "How you like to dress.",
    fields: ["preferred_style", "favorite_colors"],
  },
  {
    title: "Your budget",
    subtitle: "We&rsquo;ll dress within your means.",
    fields: ["budget"],
  },
];

const OPTS = {
  gender: ["Female", "Male", "Non-binary"],
  body_type: ["Slim", "Petite", "Athletic", "Pear", "Apple", "Rectangle", "Hourglass", "Plus Size"],
  skin_tone: ["Fair", "Light", "Medium", "Olive", "Tan", "Deep", "Dark"],
  preferred_style: ["Minimalist", "Streetwear", "Bohemian", "Classic", "Y2K", "Romantic", "Edgy", "Preppy", "Traditional / Ethnic", "Athleisure"],
  budget: ["Under ₹2,000", "₹2,000 – ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹25,000", "₹25,000+"],
};
const COLORS = ["Ivory", "Black", "Charcoal", "Beige", "Camel", "Lavender", "Sage", "Olive", "Burgundy", "Rust", "Powder Blue", "Navy", "Blush", "Emerald", "Mustard"];

export default function Onboarding() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    gender: "",
    age: "",
    body_type: "",
    skin_tone: "",
    preferred_style: "",
    favorite_colors: [],
    budget: "",
  });
  const [saving, setSaving] = useState(false);

  const setField = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const toggleColor = (c) =>
    setData((d) => ({
      ...d,
      favorite_colors: d.favorite_colors.includes(c)
        ? d.favorite_colors.filter((x) => x !== c)
        : [...d.favorite_colors, c],
    }));

  const next = async () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    // Final submit
    setSaving(true);
    try {
      await api.put("/users/me", {
        ...data,
        age: data.age ? Number(data.age) : null,
        onboarding_complete: true,
      });
      await refreshUser();
      toast.success("Profile saved", { description: "Let's compose your first look." });
      navigate("/stylist");
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || e.message);
    } finally {
      setSaving(false);
    }
  };

  const cur = STEPS[step];

  return (
    <main data-testid="onboarding-page" className="min-h-screen bg-[#FAF9FC] flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl w-full">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-12">
          {STEPS.map((_, i) => (
            <div
              key={i}
              data-testid={`onboarding-step-${i}`}
              className={`h-px transition-all duration-500 ${i <= step ? "w-16 bg-[#1A1523]" : "w-8 bg-[#E8E2F0]"}`}
            />
          ))}
          <span className="ml-3 text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">
            Step {step + 1} / {STEPS.length}
          </span>
        </div>

        <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-4">
          The Brief
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1523] leading-tight">
          {cur.title}
        </h1>
        <p className="mt-3 text-[#4A4553]">{cur.subtitle.replace("&rsquo;", "'")}</p>

        <div className="mt-10 bg-white border border-[#E8E2F0] p-8 sm:p-10 space-y-8">
          {cur.fields.includes("gender") && (
            <Field label="Gender">
              <Pills name="gender" options={OPTS.gender} value={data.gender} onChange={(v) => setField("gender", v)} />
            </Field>
          )}
          {cur.fields.includes("age") && (
            <Field label="Age">
              <input
                data-testid="onboarding-age-input"
                type="number"
                min="10"
                max="100"
                value={data.age}
                onChange={(e) => setField("age", e.target.value)}
                className="bg-transparent border-b border-[#E8E2F0] focus:border-[#1A1523] py-2 text-[#1A1523] focus:outline-none w-32"
                placeholder="e.g. 28"
              />
            </Field>
          )}
          {cur.fields.includes("body_type") && (
            <Field label="Body Type">
              <Pills name="body_type" options={OPTS.body_type} value={data.body_type} onChange={(v) => setField("body_type", v)} />
            </Field>
          )}
          {cur.fields.includes("skin_tone") && (
            <Field label="Skin Tone">
              <Pills name="skin_tone" options={OPTS.skin_tone} value={data.skin_tone} onChange={(v) => setField("skin_tone", v)} />
            </Field>
          )}
          {cur.fields.includes("preferred_style") && (
            <Field label="Preferred Style">
              <Pills name="preferred_style" options={OPTS.preferred_style} value={data.preferred_style} onChange={(v) => setField("preferred_style", v)} />
            </Field>
          )}
          {cur.fields.includes("favorite_colors") && (
            <Field label="Favorite Colors">
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => {
                  const active = data.favorite_colors.includes(c);
                  return (
                    <button
                      type="button"
                      key={c}
                      data-testid={`onboarding-color-${c.toLowerCase()}`}
                      onClick={() => toggleColor(c)}
                      className={`px-4 py-2 text-xs border transition-colors ${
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
            </Field>
          )}
          {cur.fields.includes("budget") && (
            <Field label="Per-outfit Budget">
              <Pills name="budget" options={OPTS.budget} value={data.budget} onChange={(v) => setField("budget", v)} />
            </Field>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <button
            data-testid="onboarding-skip-btn"
            onClick={async () => {
              await api.put("/users/me", { onboarding_complete: true });
              await refreshUser();
              navigate("/dashboard");
            }}
            className="text-xs uppercase tracking-[0.2em] text-[#4A4553] hover:text-[#1A1523]"
          >
            Skip for now
          </button>
          <button
            data-testid="onboarding-next-btn"
            onClick={next}
            disabled={saving}
            className="inline-flex items-center gap-3 bg-[#1A1523] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors duration-500 disabled:opacity-50"
          >
            {saving ? "Saving…" : step === STEPS.length - 1 ? "Finish" : "Continue"}
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </main>
  );
}

const Field = ({ label, children }) => (
  <div>
    <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-3">{label}</div>
    {children}
  </div>
);

const Pills = ({ name, options, value, onChange }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((o) => {
      const active = value === o;
      return (
        <button
          type="button"
          key={o}
          data-testid={`onboarding-${name}-${o.toLowerCase().replace(/[^a-z]+/g, "-")}`}
          onClick={() => onChange(o)}
          className={`px-4 py-2 text-xs border transition-colors ${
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
