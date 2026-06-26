import { useState, useEffect } from "react";
import { ArrowUpRight, User } from "lucide-react";
import api, { formatApiErrorDetail } from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const OPTS = {
  gender: ["Female", "Male", "Non-binary"],
  body_type: ["Slim", "Petite", "Athletic", "Pear", "Apple", "Rectangle", "Hourglass", "Plus Size"],
  skin_tone: ["Fair", "Light", "Medium", "Olive", "Tan", "Deep", "Dark"],
  preferred_style: ["Minimalist", "Streetwear", "Bohemian", "Classic", "Y2K", "Romantic", "Edgy", "Preppy", "Traditional / Ethnic", "Athleisure"],
  budget: ["Under ₹2,000", "₹2,000 – ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹25,000", "₹25,000+"],
};
const COLORS = ["Ivory", "Black", "Charcoal", "Beige", "Camel", "Lavender", "Sage", "Olive", "Burgundy", "Rust", "Powder Blue", "Navy", "Blush", "Emerald", "Mustard"];

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const p = user?.profile || {};
  const [form, setForm] = useState({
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
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const p2 = user?.profile || {};
    setForm({
      name: user?.name || "",
      age: p2.age || "",
      gender: p2.gender || "",
      height_cm: p2.height_cm || "",
      weight_kg: p2.weight_kg || "",
      skin_tone: p2.skin_tone || "",
      body_type: p2.body_type || "",
      preferred_style: p2.preferred_style || "",
      favorite_colors: p2.favorite_colors || [],
      budget: p2.budget || "",
    });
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
      toast.success("Profile updated");
    } catch (e2) {
      setError(formatApiErrorDetail(e2.response?.data?.detail) || e2.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div data-testid="profile-page" className="min-h-screen bg-[#FAF9FC]">
      <AppNavbar />

      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-[#9D84B7]" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7]">Profile</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1523] leading-tight">
          Your <em className="italic text-[#7B5C9D]">taste card.</em>
        </h1>
        <p className="mt-3 text-[#4A4553]">
          Every detail sharpens your recommendations.
        </p>

        <form onSubmit={save} data-testid="profile-form" className="mt-10 bg-white border border-[#E8E2F0] p-8 sm:p-12 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <TextField label="Name" testid="name" value={form.name} onChange={(v) => set("name", v)} />
            <TextField label="Age" testid="age" type="number" value={form.age} onChange={(v) => set("age", v)} />
            <TextField label="Height (cm)" testid="height" type="number" value={form.height_cm} onChange={(v) => set("height_cm", v)} />
            <TextField label="Weight (kg)" testid="weight" type="number" value={form.weight_kg} onChange={(v) => set("weight_kg", v)} />
          </div>

          <Row label="Gender">
            <Pills name="gender" options={OPTS.gender} value={form.gender} onChange={(v) => set("gender", v)} />
          </Row>
          <Row label="Body Type">
            <Pills name="body_type" options={OPTS.body_type} value={form.body_type} onChange={(v) => set("body_type", v)} />
          </Row>
          <Row label="Skin Tone">
            <Pills name="skin_tone" options={OPTS.skin_tone} value={form.skin_tone} onChange={(v) => set("skin_tone", v)} />
          </Row>
          <Row label="Preferred Style">
            <Pills name="preferred_style" options={OPTS.preferred_style} value={form.preferred_style} onChange={(v) => set("preferred_style", v)} />
          </Row>
          <Row label="Budget">
            <Pills name="budget" options={OPTS.budget} value={form.budget} onChange={(v) => set("budget", v)} />
          </Row>
          <Row label="Favorite Colors">
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => {
                const active = form.favorite_colors.includes(c);
                return (
                  <button
                    type="button"
                    key={c}
                    data-testid={`profile-color-${c.toLowerCase()}`}
                    onClick={() => toggleColor(c)}
                    className={`px-4 py-2 text-xs border transition-colors ${
                      active
                        ? "bg-[#1A1523] text-white border-[#1A1523]"
                        : "border-[#E8E2F0] text-[#1A1523] hover:border-[#1A1523]"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </Row>

          {error && (
            <div data-testid="profile-error" className="bg-[#FAF0F0] border border-[#E8C8C8] text-[#7A2222] text-sm px-4 py-3">
              {error}
            </div>
          )}

          <button
            data-testid="profile-save-btn"
            disabled={saving}
            type="submit"
            className="inline-flex items-center gap-3 bg-[#1A1523] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save changes"}
            <ArrowUpRight size={14} />
          </button>
        </form>
      </section>
    </div>
  );
}

const TextField = ({ label, testid, type = "text", value, onChange }) => (
  <div>
    <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-2">{label}</div>
    <input
      data-testid={`profile-input-${testid}`}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-transparent border-b border-[#E8E2F0] focus:border-[#1A1523] py-2 text-[#1A1523] focus:outline-none"
    />
  </div>
);

const Row = ({ label, children }) => (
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
          data-testid={`profile-${name}-${o.toLowerCase().replace(/[^a-z]+/g, "-")}`}
          onClick={() => onChange(o)}
          className={`px-4 py-2 text-xs border transition-colors ${
            active
              ? "bg-[#1A1523] text-white border-[#1A1523]"
              : "border-[#E8E2F0] text-[#1A1523] hover:border-[#1A1523]"
          }`}
        >
          {o}
        </button>
      );
    })}
  </div>
);
