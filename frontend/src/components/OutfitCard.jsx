import { Heart, Trash2, Share2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { useState } from "react";

export default function OutfitCard({ outfit, onChange, compact = false }) {
  const [saving, setSaving] = useState(false);
  const rec = outfit.recommendation || {};

  const onSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.post(`/stylist/outfit/${outfit.id}/save`);
      toast.success(data.saved ? "Saved to your edit" : "Removed from saved");
      onChange?.({ ...outfit, saved: data.saved });
    } catch {
      toast.error("Could not update");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!window.confirm("Remove this outfit?")) return;
    try {
      await api.delete(`/stylist/outfit/${outfit.id}`);
      toast.success("Outfit removed");
      onChange?.(null);
    } catch {
      toast.error("Could not delete");
    }
  };

  const onShare = async () => {
    const text = `${rec.outfit_name} — ${rec.description}\n\nGenerated on StyleMate.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: rec.outfit_name, text });
      } catch {/* user cancelled */}
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    }
  };

  return (
    <article
      data-testid="outfit-card"
      className="bg-white border border-[#E8E2F0] overflow-hidden group"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative overflow-hidden bg-[#F3EDF7] min-h-[380px] lg:min-h-[560px]">
          {outfit.image_data ? (
            <img
              data-testid="outfit-image"
              src={outfit.image_data}
              alt={rec.outfit_name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#9D84B7] gap-3">
              <Sparkles size={28} />
              <span className="text-xs uppercase tracking-[0.3em]">No image yet</span>
            </div>
          )}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-2 text-[10px] tracking-[0.25em] uppercase text-[#1A1523]">
            Confidence · {rec.confidence_score || "—"}%
          </div>
        </div>

        <div className="p-8 sm:p-12 flex flex-col">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">
            {(rec.primary_colors || [])[0] || "Edit"}
          </span>
          <h3
            data-testid="outfit-name"
            className="mt-3 font-serif text-3xl sm:text-4xl text-[#1A1523] leading-tight"
          >
            {rec.outfit_name}
          </h3>
          <p className="mt-4 text-[#4A4553] leading-relaxed text-sm sm:text-base">
            {rec.description}
          </p>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
            <Field label="Top" value={rec.top} />
            <Field label="Bottom" value={rec.bottom} />
            <Field label="Footwear" value={rec.footwear} />
            <Field label="Jewelry" value={rec.jewelry} />
            <Field label="Hair" value={rec.hairstyle} />
            <Field label="Makeup" value={rec.makeup} />
            <Field label="Accessories" value={(rec.accessories || []).join(", ")} />
            <Field label="Budget" value={rec.estimated_budget} />
          </dl>

          {rec.styling_tips?.length > 0 && (
            <div className="mt-6">
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-3">
                Stylist&rsquo;s tips
              </div>
              <ul className="space-y-2">
                {rec.styling_tips.map((t, i) => (
                  <li key={i} className="text-sm text-[#4A4553] flex items-start gap-2">
                    <span className="text-[#9D84B7] mt-1">·</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!compact && (
            <div className="mt-8 pt-6 border-t border-[#E8E2F0] flex flex-wrap items-center gap-3">
              <button
                data-testid="outfit-save-btn"
                onClick={onSave}
                disabled={saving}
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-500 ${
                  outfit.saved
                    ? "bg-[#7B5C9D] text-white"
                    : "bg-[#1A1523] text-white hover:bg-[#7B5C9D]"
                }`}
              >
                <Heart size={14} fill={outfit.saved ? "currentColor" : "none"} />
                {outfit.saved ? "Saved" : "Save"}
              </button>
              <button
                data-testid="outfit-share-btn"
                onClick={onShare}
                className="inline-flex items-center gap-2 border border-[#E8E2F0] hover:border-[#1A1523] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#1A1523] transition-colors"
              >
                <Share2 size={14} />
                Share
              </button>
              <button
                data-testid="outfit-delete-btn"
                onClick={onDelete}
                className="ml-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#4A4553] hover:text-[#1A1523] transition-colors"
              >
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

const Field = ({ label, value }) => (
  <div>
    <dt className="text-[10px] tracking-[0.25em] uppercase text-[#9D84B7] mb-1">{label}</dt>
    <dd className="text-[#1A1523]">{value || "—"}</dd>
  </div>
);
