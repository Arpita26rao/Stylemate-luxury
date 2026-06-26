import { useEffect, useState, useRef } from "react";
import { Upload, Heart, Trash2, Shirt } from "lucide-react";
import api from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import { toast } from "sonner";

const CATEGORIES = ["top", "bottom", "footwear", "outerwear", "dress", "accessory"];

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

  useEffect(() => {
    load();
  }, []);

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
    if (!form.image_data) {
      toast.error("Please add an image");
      return;
    }
    try {
      const { data } = await api.post("/wardrobe", form);
      setItems([data, ...items]);
      setForm({ name: "", category: "top", color: "", notes: "", image_data: "" });
      setAdding(false);
      toast.success("Added to your wardrobe");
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

  const filtered = filter === "all" ? items : filter === "favorites" ? items.filter((it) => it.favorite) : items.filter((it) => it.category === filter);

  return (
    <div data-testid="wardrobe-page" className="min-h-screen bg-[#FAF9FC]">
      <AppNavbar />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-[#9D84B7]" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7]">My Wardrobe</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1523] leading-tight">
            Your <em className="italic text-[#7B5C9D]">closet, indexed.</em>
          </h1>
          <button
            data-testid="wardrobe-add-btn"
            onClick={() => setAdding(!adding)}
            className="inline-flex items-center gap-3 bg-[#1A1523] text-white px-6 py-3 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors"
          >
            <Upload size={14} />
            {adding ? "Cancel" : "Add Piece"}
          </button>
        </div>

        {adding && (
          <form
            onSubmit={submitNew}
            data-testid="wardrobe-add-form"
            className="mt-10 bg-white border border-[#E8E2F0] p-8 grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-3">Image</div>
              <div
                onClick={() => fileInput.current?.click()}
                className="border-2 border-dashed border-[#E8E2F0] aspect-square flex items-center justify-center cursor-pointer hover:border-[#7B5C9D] transition-colors overflow-hidden"
              >
                {form.image_data ? (
                  <img src={form.image_data} alt="upload" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center text-[#9D84B7]">
                    <Upload size={24} className="mx-auto" />
                    <div className="mt-2 text-xs uppercase tracking-[0.2em]">Click to upload</div>
                  </div>
                )}
              </div>
              <input
                ref={fileInput}
                data-testid="wardrobe-file-input"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onFile}
              />
            </div>

            <div className="space-y-6">
              <Input label="Name" testid="name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="e.g. Cream silk shirt" />
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-3">Category</div>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      data-testid={`wardrobe-cat-${c}`}
                      onClick={() => setForm({ ...form, category: c })}
                      className={`px-4 py-2 text-xs border transition-colors capitalize ${
                        form.category === c
                          ? "bg-[#1A1523] text-white border-[#1A1523]"
                          : "border-[#E8E2F0] text-[#1A1523] hover:border-[#1A1523]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <Input label="Color" testid="color" value={form.color} onChange={(v) => setForm({ ...form, color: v })} placeholder="e.g. Ivory" />
              <Input label="Notes" testid="notes" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="optional" />
              <button
                data-testid="wardrobe-submit-btn"
                type="submit"
                className="w-full bg-[#1A1523] text-white px-6 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors"
              >
                Save piece
              </button>
            </div>
          </form>
        )}

        <div className="mt-10 flex flex-wrap gap-2">
          {["all", "favorites", ...CATEGORIES].map((c) => (
            <button
              key={c}
              data-testid={`wardrobe-filter-${c}`}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.2em] border transition-colors capitalize ${
                filter === c
                  ? "bg-[#1A1523] text-white border-[#1A1523]"
                  : "border-[#E8E2F0] text-[#1A1523] hover:border-[#1A1523]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="text-[#9D84B7] text-xs uppercase tracking-[0.3em]">Loading…</div>
          ) : filtered.length === 0 ? (
            <div data-testid="wardrobe-empty" className="bg-white border border-[#E8E2F0] p-16 text-center">
              <Shirt size={32} className="mx-auto text-[#9D84B7]" />
              <p className="mt-4 text-[#4A4553]">No pieces yet. Add your first.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((it) => (
                <div
                  key={it.id}
                  data-testid={`wardrobe-item-${it.id}`}
                  className="bg-white border border-[#E8E2F0] group relative"
                >
                  <div className="aspect-square overflow-hidden bg-[#F3EDF7]">
                    <img src={it.image_data} alt={it.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="text-[10px] tracking-[0.25em] uppercase text-[#9D84B7]">{it.category}</div>
                    <div className="mt-2 font-serif text-lg text-[#1A1523] leading-tight">{it.name}</div>
                    <div className="mt-1 text-xs text-[#4A4553]">{it.color}</div>
                  </div>
                  <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      data-testid={`wardrobe-fav-${it.id}`}
                      onClick={() => toggleFav(it.id)}
                      className="w-9 h-9 bg-white/95 backdrop-blur flex items-center justify-center border border-[#E8E2F0] hover:border-[#1A1523]"
                    >
                      <Heart size={14} fill={it.favorite ? "#7B5C9D" : "none"} className={it.favorite ? "text-[#7B5C9D]" : "text-[#1A1523]"} />
                    </button>
                    <button
                      data-testid={`wardrobe-del-${it.id}`}
                      onClick={() => remove(it.id)}
                      className="w-9 h-9 bg-white/95 backdrop-blur flex items-center justify-center border border-[#E8E2F0] hover:border-[#1A1523]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

const Input = ({ label, testid, value, onChange, placeholder, required }) => (
  <div>
    <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-2">{label}</div>
    <input
      data-testid={`wardrobe-input-${testid}`}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-transparent border-b border-[#E8E2F0] focus:border-[#1A1523] py-2 text-[#1A1523] focus:outline-none"
    />
  </div>
);
