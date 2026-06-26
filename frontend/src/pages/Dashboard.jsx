import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Shirt, Heart, ArrowRight, MessageCircle, TrendingUp } from "lucide-react";
import api from "@/lib/api";
import AppNavbar from "@/components/AppNavbar";
import { useAuth } from "@/contexts/AuthContext";
import OutfitCard from "@/components/OutfitCard";

export default function Dashboard() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [saved, setSaved] = useState([]);
  const [wardrobe, setWardrobe] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [h, s, w] = await Promise.all([
        api.get("/stylist/history"),
        api.get("/stylist/saved"),
        api.get("/wardrobe"),
      ]);
      setHistory(h.data);
      setSaved(s.data);
      setWardrobe(w.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const profile = user?.profile || {};
  const profileFields = ["gender", "age", "body_type", "skin_tone", "preferred_style", "budget", "favorite_colors"];
  const filled = profileFields.filter((k) => {
    const v = profile[k];
    return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && v !== "";
  }).length;
  const completion = Math.round((filled / profileFields.length) * 100);

  return (
    <div data-testid="dashboard-page" className="min-h-screen bg-gradient-to-br from-purple-50/40 via-white to-pink-50/40">
      <AppNavbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Welcome */}
        <div className="mb-8">
          <h1
            data-testid="dashboard-welcome"
            className="font-display font-bold text-3xl sm:text-4xl text-gray-900"
          >
            Hi {user?.name?.split(" ")[0] || "friend"} 👋
          </h1>
          <p className="mt-2 text-gray-600">Here&rsquo;s what&rsquo;s happening in your wardrobe today.</p>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-10">
          <Link
            to="/stylist"
            data-testid="dashboard-action-stylist"
            className="card-hover relative bg-brand-gradient rounded-3xl p-7 text-white overflow-hidden group"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <Sparkles size={28} className="text-white mb-6" />
            <div className="font-display font-bold text-2xl">Generate Outfit ✨</div>
            <p className="mt-2 text-white/85 text-sm">Get a complete AI-styled look in seconds.</p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
              Start <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            to="/chat"
            data-testid="dashboard-action-chat"
            className="card-hover bg-white rounded-3xl p-7 border border-purple-100 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center mb-6">
              <MessageCircle size={20} className="text-pink-600" />
            </div>
            <div className="font-display font-bold text-2xl text-gray-900">Chat with stylist 💬</div>
            <p className="mt-2 text-gray-600 text-sm">Ask anything — colour, occasion, wardrobe.</p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-600">
              Open chat <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <div data-testid="dashboard-completion" className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-7 border border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-semibold text-purple-700">Your profile</div>
              <div className="text-2xl font-display font-bold text-purple-700">{completion}%</div>
            </div>
            <div className="h-2 bg-white rounded-full overflow-hidden">
              <div className="h-full bg-brand-gradient transition-all duration-1000" style={{ width: `${completion}%` }} />
            </div>
            <p className="mt-4 text-sm text-gray-700">Complete it for sharper outfits.</p>
            <Link to="/profile" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:text-purple-800">
              Complete profile <ArrowRight size={12} />
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-12">
          <Stat label="Outfits generated" value={loading ? "—" : history.length} icon={Sparkles} color="purple" />
          <Stat label="Saved outfits" value={loading ? "—" : saved.length} icon={Heart} color="pink" />
          <Stat label="Wardrobe pieces" value={loading ? "—" : wardrobe.length} icon={Shirt} color="rose" />
          <Stat label="Favourite colours" value={(user?.profile?.favorite_colors || []).length} icon={TrendingUp} color="amber" />
        </div>

        {/* Saved outfits */}
        <div className="mb-12">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                Your saved outfits 💜
              </h2>
              <p className="mt-1 text-gray-600 text-sm">Looks you loved.</p>
            </div>
            {saved.length > 0 && (
              <div className="text-sm font-medium text-purple-600">{saved.length} saved</div>
            )}
          </div>

          {loading ? (
            <div data-testid="dashboard-loading" className="bg-white rounded-3xl p-10 text-center border border-purple-100">
              <div className="text-sm text-gray-500">Loading…</div>
            </div>
          ) : saved.length === 0 ? (
            <div data-testid="dashboard-empty-saved" className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-dashed border-purple-200">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Heart size={22} className="text-purple-600" />
              </div>
              <h3 className="font-display font-semibold text-lg text-gray-900">No saved outfits yet</h3>
              <p className="mt-1 text-sm text-gray-600">Generate your first look — you&rsquo;ll love it.</p>
              <Link to="/stylist" className="mt-5 inline-flex items-center gap-2 bg-brand-gradient text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md">
                <Sparkles size={14} /> Generate Outfit
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {saved.slice(0, 3).map((o) => (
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
        </div>

        {/* Recent history */}
        {history.length > 0 && (
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 mb-5">
              Recent generations
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {history.slice(0, 8).map((o) => (
                <div
                  key={o.id}
                  data-testid={`history-thumb-${o.id}`}
                  className="card-hover bg-white border border-purple-100 rounded-2xl overflow-hidden"
                >
                  <div className="aspect-[3/4] bg-gradient-to-br from-purple-100 to-pink-100 overflow-hidden">
                    {o.image_data ? (
                      <img src={o.image_data} alt={o.recommendation?.outfit_name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Sparkles size={22} className="text-purple-400" />
                      </div>
                    )}
                  </div>
                  <div className="p-3 sm:p-4">
                    <div className="text-[10px] font-semibold text-purple-600 uppercase tracking-wide">
                      {o.request?.occasion}
                    </div>
                    <div className="mt-1.5 font-display font-semibold text-sm text-gray-900 leading-tight truncate">
                      {o.recommendation?.outfit_name}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

const STAT_COLOR = {
  purple: { bg: "bg-purple-100", text: "text-purple-600" },
  pink: { bg: "bg-pink-100", text: "text-pink-600" },
  rose: { bg: "bg-rose-100", text: "text-rose-600" },
  amber: { bg: "bg-amber-100", text: "text-amber-600" },
};

const Stat = ({ label, value, icon: Icon, color }) => {
  const c = STAT_COLOR[color];
  return (
    <div data-testid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`} className="bg-white rounded-2xl p-4 sm:p-5 border border-purple-100">
      <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center mb-3`}>
        <Icon size={16} className={c.text} />
      </div>
      <div className="font-display font-bold text-2xl text-gray-900">{value}</div>
      <div className="mt-0.5 text-xs sm:text-sm text-gray-600">{label}</div>
    </div>
  );
};
