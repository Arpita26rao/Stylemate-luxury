import { useEffect, useState, useRef } from "react";
import { Upload, Heart, Trash2, Shirt, Plus, X } from "lucide-react";
import api from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import { toast } from "sonner";

const CATEGORIES = [
  { value: "top", emoji: "👚", label: "Top" },
  { value: "bottom", emoji: "👖", label: "Bottom" },
  { value: "footwear", emoji: "👟", label: "Shoes" },
  { value: "outerwear", emoji: "🧥", label: "Outerwear" },
  { value: "dress", emoji: "👗", label: "Dress" },
  { value: "accessory", emoji: "🎒", label: "Accessory" },
];

export default function Wardrobe() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", category: "top", color: "", notes: "", image_data: "" });
  const fileInput = useRef();

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/wardrobe");
      setItems(data);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Image too large", { description: "Max 4MB." });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, image_data: reader.result }));
    reader.readAsDataURL(file);
  };

  const submitNew = async (e) => {
    e.preventDefault();
    if (!form.image_data) return toast.error("Please add an image");
    try {
      const { data } = await api.post("/wardrobe", form);
      setItems([data, ...items]);
      setForm({ name: "", category: "top", color: "", notes: "", image_data: "" });
      setAdding(false);
      toast.success("Added to your wardrobe 💜");
    } catch {
      toast.error("Could not add item");
    }
  };

  const toggleFav = async (id) => {
    try {
      const { data } = await api.patch(`/wardrobe/${id}/favorite`);
      setItems(items.map((it) => (it.id === id ? { ...it, favorite: data.favorite } : it)));
    } catch {
      toast.error("Could not update");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Remove this item?")) return;
    try {
      await api.delete(`/wardrobe/${id}`);
      setItems(items.filter((it) => it.id !== id));
      toast.success("Removed");
    } catch {
      toast.error("Could not remove");
    }
  };

  const filtered = filter === "all"
    ? items
    : filter === "favorites"
    ? items.filter((it) => it.favorite)
    : items.filter((it) => it.category === filter);

  return (
    <div data-testid="wardrobe-page" className="min-h-screen bg-gradient-to-br from-purple-50/40 via-white to-pink-50/40">
      <AppNavbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900">
              My Wardrobe 👗
            </h1>
            <p className="mt-2 text-gray-600">Upload your clothes — we&rsquo;ll mix and match.</p>
          </div>
          <button
            data-testid="wardrobe-add-btn"
            onClick={() => setAdding(!adding)}
            className="inline-flex items-center gap-2 bg-brand-gradient text-white font-semibold px-5 py-3 rounded-full shadow-lg shadow-purple-200 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            {adding ? <X size={16} /> : <Plus size={16} />}
            {adding ? "Cancel" : "Add Piece"}
          </button>
        </div>

        {adding && (
          <form onSubmit={submitNew} data-testid="wardrobe-add-form" className="mb-8 bg-white rounded-3xl border border-purple-100 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 shadow-lg shadow-purple-100">
            <div>
              <div className="text-sm font-semibold text-gray-900 mb-3">Photo</div>
              <div
                onClick={() => fileInput.current?.click()}
                className="border-2 border-dashed border-purple-200 hover:border-purple-400 rounded-2xl aspect-square flex items-center justify-center cursor-pointer overflow-hidden bg-purple-50/30 transition-colors"
              >
                {form.image_data ? (
                  <img src={form.image_data} alt="upload" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center text-gray-500">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-3">
                      <Upload size={20} className="text-purple-600" />
                    </div>
                    <div className="text-sm font-medium">Click to upload</div>
                    <div className="text-xs mt-1">JPG / PNG · Max 4MB</div>
                  </div>
                )}
              </div>
              <input ref={fileInput} data-testid="wardrobe-file-input" type="file" accept="image/*" className="hidden" onChange={onFile} />
            </div>

            <div className="space-y-4">
              <TextInput label="Name" testid="name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="e.g. White cotton shirt" />
              <div>
                <div className="text-sm font-semibold text-gray-900 mb-3">Category</div>
                <div className="grid grid-cols-3 gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      data-testid={`wardrobe-cat-${c.value}`}
                      onClick={() => setForm({ ...form, category: c.value })}
                      className={`p-2 rounded-2xl border-2 transition-all text-center ${
                        form.category === c.value
                          ? "border-purple-500 bg-purple-50"
                          : "border-purple-100 hover:border-purple-300 bg-white"
                      }`}
                    >
                      <div className="text-xl">{c.emoji}</div>
                      <div className="text-xs font-medium text-gray-700 mt-1">{c.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <TextInput label="Colour" testid="color" value={form.color} onChange={(v) => setForm({ ...form, color: v })} placeholder="e.g. Lavender" />
              <TextInput label="Notes (optional)" testid="notes" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="e.g. Wedding gift" />
              <button data-testid="wardrobe-submit-btn" type="submit" className="w-full bg-brand-gradient text-white font-semibold py-3 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                Save piece
              </button>
            </div>
          </form>
        )}

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-6 overflow-x-auto">
          {[
            { value: "all", emoji: "✨", label: "All" },
            { value: "favorites", emoji: "❤️", label: "Favourites" },
            ...CATEGORIES,
          ].map((c) => (
            <button
              key={c.value}
              data-testid={`wardrobe-filter-${c.value}`}
              onClick={() => setFilter(c.value)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === c.value
                  ? "bg-brand-gradient text-white shadow-md"
                  : "bg-white border border-purple-100 text-gray-700 hover:border-purple-300"
              }`}
            >
              <span>{c.emoji}</span>
              {c.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-sm text-gray-500">Loading…</div>
        ) : filtered.length === 0 ? (
          <div data-testid="wardrobe-empty" className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-dashed border-purple-200">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
              <Shirt size={22} className="text-purple-600" />
            </div>
            <h3 className="font-display font-semibold text-lg text-gray-900">No pieces yet</h3>
            <p className="mt-1 text-gray-600 text-sm">Add your first wardrobe item.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filtered.map((it) => (
              <div key={it.id} data-testid={`wardrobe-item-${it.id}`} className="card-hover relative bg-white border border-purple-100 rounded-2xl overflow-hidden group">
                <div className="aspect-square overflow-hidden bg-purple-50">
                  <img src={it.image_data} alt={it.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-3 sm:p-4">
                  <div className="text-[10px] font-semibold text-purple-600 uppercase tracking-wide">
                    {CATEGORIES.find((c) => c.value === it.category)?.emoji} {it.category}
                  </div>
                  <div className="mt-1.5 font-display font-semibold text-sm text-gray-900 truncate">
                    {it.name}
                  </div>
                  {it.color && <div className="text-xs text-gray-500 mt-0.5">{it.color}</div>}
                </div>
                <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button data-testid={`wardrobe-fav-${it.id}`} onClick={() => toggleFav(it.id)} className="w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-md flex items-center justify-center hover:scale-110 transition-transform">
                    <Heart size={14} fill={it.favorite ? "#EC4899" : "none"} className={it.favorite ? "text-pink-500" : "text-gray-700"} />
                  </button>
                  <button data-testid={`wardrobe-del-${it.id}`} onClick={() => remove(it.id)} className="w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-md flex items-center justify-center hover:scale-110 hover:text-rose-600 transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const TextInput = ({ label, testid, value, onChange, placeholder, required }) => (
  <div>
    <div className="text-sm font-semibold text-gray-900 mb-2">{label}</div>
    <input
      data-testid={`wardrobe-input-${testid}`}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-3 bg-purple-50/50 border border-purple-100 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all text-sm"
    />
  </div>
);
