import { Heart, Trash2, Share2, Sparkles, RefreshCw, ImageOff, ShoppingBag, Tag } from "lucide-react";
import { toast } from "sonner";
import api, { formatApiErrorDetail } from "@/lib/api";
import { useState } from "react";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80";

export default function OutfitCard({ outfit, onChange, compact = false }) {
  const [saving, setSaving] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgBroken, setImgBroken] = useState(false);
  const rec = outfit.recommendation || {};
  const req = outfit.request || {};
  const hasImage = !!outfit.image_data && !imgBroken;
  const hasError = !outfit.image_data && !!outfit.image_error;

  const buyKeywords = encodeURIComponent(
    [rec.top, rec.bottom, rec.footwear, (rec.primary_colors || [])[0]].filter(Boolean).join(" ")
  );
  const myntraUrl = `https://www.myntra.com/${buyKeywords ? `?rawQuery=${buyKeywords}` : ""}`;

  const onSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.post(`/stylist/outfit/${outfit.id}/save`);
      toast.success(data.saved ? "Saved to your collection 💜" : "Removed from saved");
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

  const onRegenerate = async () => {
    setRegenerating(true);
    try {
      const { data } = await api.post(`/stylist/outfit/${outfit.id}/regenerate-image`);
      toast.success("New image rendered ✨");
      setImgBroken(false);
      setImgLoaded(false);
      onChange?.(data);
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Could not regenerate image");
    } finally {
      setRegenerating(false);
    }
  };

  return (
    <article data-testid="outfit-card" className="bg-white rounded-3xl shadow-lg shadow-purple-100 border border-purple-100 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* IMAGE PANE */}
        <div className="relative overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 min-h-[420px] lg:min-h-[600px]">
          {hasImage ? (
            <>
              {!imgLoaded && (
                <div data-testid="outfit-image-loading" className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-100 to-pink-100">
                  <div className="w-12 h-12 rounded-2xl bg-brand-gradient flex items-center justify-center animate-pulse">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-purple-700">Loading image…</span>
                </div>
              )}
              <img
                data-testid="outfit-image"
                src={outfit.image_data}
                alt={rec.outfit_name}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgBroken(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              />
            </>
          ) : (
            <>
              <img data-testid="outfit-image-fallback" src={FALLBACK_IMAGE} alt="placeholder" className="absolute inset-0 w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-b from-purple-100/40 via-white/30 to-pink-100/80" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                {hasError ? (
                  <>
                    <div className="w-14 h-14 rounded-2xl bg-rose-100 flex items-center justify-center mb-4">
                      <ImageOff size={24} className="text-rose-600" />
                    </div>
                    <div data-testid="outfit-image-error" className="text-base font-semibold text-gray-900">
                      Image render failed
                    </div>
                    <p className="mt-2 text-sm text-gray-600 max-w-xs">
                      The outfit is ready — give the image one more try.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mb-4">
                      <Sparkles size={24} className="text-purple-600" />
                    </div>
                    <div className="text-base font-semibold text-gray-900">Image rendering</div>
                  </>
                )}
                {outfit.id && (
                  <button
                    data-testid="outfit-regenerate-btn"
                    onClick={onRegenerate}
                    disabled={regenerating}
                    className="mt-5 inline-flex items-center gap-2 bg-brand-gradient text-white px-5 py-3 rounded-full text-sm font-semibold shadow-md disabled:opacity-50"
                  >
                    <RefreshCw size={14} className={regenerating ? "animate-spin" : ""} />
                    {regenerating ? "Rendering…" : "Render image"}
                  </button>
                )}
              </div>
            </>
          )}
          {hasImage && rec.confidence_score && (
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-2 rounded-full text-xs font-semibold text-purple-700 shadow-md">
              ✨ {rec.confidence_score}% match
            </div>
          )}
          {req.occasion && (
            <div className="absolute top-4 right-4 bg-brand-gradient px-3 py-2 rounded-full text-xs font-semibold text-white shadow-md">
              {req.occasion}
            </div>
          )}
        </div>

        {/* TEXT PANE */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col">
          {(rec.primary_colors || []).length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {(rec.primary_colors || []).slice(0, 4).map((c) => (
                <span key={c} data-testid={`outfit-color-${c.toLowerCase().replace(/\s+/g, "-")}`} className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  {c}
                </span>
              ))}
            </div>
          )}

          <h3 data-testid="outfit-name" className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 leading-tight">
            {rec.outfit_name}
          </h3>
          <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
            {rec.description}
          </p>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="👚 Top" value={rec.top} />
            <Field label="👖 Bottom" value={rec.bottom} />
            <Field label="👟 Shoes" value={rec.footwear} />
            <Field label="💍 Jewelry" value={rec.jewelry} />
            <Field label="💇 Hair" value={rec.hairstyle} />
            <Field label="💄 Makeup" value={rec.makeup} />
            <Field label="🎒 Accessories" value={(rec.accessories || []).join(", ")} />
            <Field label="💰 Budget" value={rec.estimated_budget} />
          </dl>

          {rec.styling_tips?.length > 0 && (
            <div className="mt-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Tag size={16} className="text-purple-600" />
                <span className="font-display font-semibold text-sm text-gray-900">
                  Stylist tips
                </span>
              </div>
              <ul className="space-y-2">
                {rec.styling_tips.map((t, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!compact && (
            <div className="mt-6 pt-5 border-t border-purple-100 flex flex-wrap gap-2">
              <button
                data-testid="outfit-save-btn"
                onClick={onSave}
                disabled={saving}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  outfit.saved
                    ? "bg-pink-100 text-pink-700"
                    : "bg-brand-gradient text-white shadow-md hover:shadow-lg hover:-translate-y-0.5"
                }`}
              >
                <Heart size={14} fill={outfit.saved ? "currentColor" : "none"} />
                {outfit.saved ? "Saved" : "Save Outfit"}
              </button>
              <a
                data-testid="outfit-buy-similar-btn"
                href={myntraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-amber-200 transition-colors"
              >
                <ShoppingBag size={14} />
                Buy Similar
              </a>
              <button
                data-testid="outfit-share-btn"
                onClick={onShare}
                className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-purple-100 transition-colors"
              >
                <Share2 size={14} />
                Share
              </button>
              <button
                data-testid="outfit-delete-btn"
                onClick={onDelete}
                className="ml-auto inline-flex items-center gap-2 text-gray-500 hover:text-rose-600 px-3 py-2.5 rounded-full text-sm font-medium transition-colors"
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
  <div className="bg-white rounded-xl border border-purple-50 px-4 py-3">
    <dt className="text-xs font-medium text-gray-500 mb-1">{label}</dt>
    <dd className="text-sm text-gray-900 font-medium">{value || "—"}</dd>
  </div>
);
