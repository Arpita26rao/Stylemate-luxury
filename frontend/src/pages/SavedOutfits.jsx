import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Sparkles, ArrowRight } from "lucide-react";
import api from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import OutfitCard from "@/components/OutfitCard";

export default function SavedOutfits() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/stylist/saved")
      .then(({ data }) => setSaved(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div data-testid="saved-page" className="min-h-screen bg-gradient-to-br from-purple-50/40 via-white to-pink-50/40">
      <AppNavbar />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center">
            <Heart size={20} className="text-pink-600" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900">
              Saved outfits 💜
            </h1>
            <p className="mt-1 text-gray-600">Looks you loved on this device.</p>
          </div>
        </div>

        {loading ? (
          <div data-testid="saved-loading" className="bg-white rounded-3xl p-10 text-center border border-purple-100">
            <div className="text-sm text-gray-500">Loading…</div>
          </div>
        ) : saved.length === 0 ? (
          <div data-testid="saved-empty" className="bg-white rounded-3xl p-10 sm:p-16 text-center border border-dashed border-purple-200">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
              <Sparkles size={22} className="text-purple-600" />
            </div>
            <h3 className="font-display font-semibold text-lg text-gray-900">No saved outfits yet</h3>
            <p className="mt-1 text-sm text-gray-600">Generate a look — you can save the ones you love.</p>
            <Link
              to="/stylist"
              data-testid="saved-go-stylist"
              className="mt-5 inline-flex items-center gap-2 bg-brand-gradient text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md"
            >
              <Sparkles size={14} /> Generate Outfit <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {saved.map((o) => (
              <OutfitCard
                key={o.id}
                outfit={o}
                onChange={(updated) => {
                  if (updated === null) setSaved(saved.filter((x) => x.id !== o.id));
                  else setSaved(saved.map((x) => (x.id === o.id ? updated : x)));
                }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
