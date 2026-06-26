import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Shirt, Heart, ArrowUpRight, MessageCircle } from "lucide-react";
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
    <div data-testid="dashboard-page" className="min-h-screen bg-[#FAF9FC]">
      <AppNavbar />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-[#9D84B7]" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7]">
            Members Lounge
          </span>
        </div>
        <h1
          data-testid="dashboard-welcome"
          className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1523] leading-tight"
        >
          Welcome, <em className="italic text-[#7B5C9D]">{user?.name?.split(" ")[0] || "darling"}.</em>
        </h1>

        {/* Quick actions + completion */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Link
            to="/stylist"
            data-testid="dashboard-action-stylist"
            className="lg:col-span-5 bg-[#1A1523] text-white p-8 group hover:bg-[#7B5C9D] transition-colors duration-500"
          >
            <Sparkles size={22} className="text-[#C6B0E2]" />
            <div className="mt-8">
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#C6B0E2] mb-2">
                AI Stylist
              </div>
              <div className="font-serif text-3xl">Compose a new look</div>
              <div className="mt-3 text-sm text-white/70">A two-minute brief, a one-of-a-kind edit.</div>
            </div>
            <ArrowUpRight size={18} className="mt-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>

          <Link
            to="/chat"
            data-testid="dashboard-action-chat"
            className="lg:col-span-4 bg-white border border-[#E8E2F0] p-8 group hover:border-[#1A1523] transition-colors"
          >
            <MessageCircle size={22} className="text-[#9D84B7]" />
            <div className="mt-8">
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-2">
                Chat
              </div>
              <div className="font-serif text-3xl text-[#1A1523]">Ask anything</div>
              <div className="mt-3 text-sm text-[#4A4553]">From a colour question to a wedding crisis.</div>
            </div>
          </Link>

          <div
            data-testid="dashboard-completion"
            className="lg:col-span-3 bg-[#F3EDF7] p-8 border border-[#E8E2F0]"
          >
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">
              Profile · {completion}%
            </div>
            <div className="mt-4 h-1 bg-white">
              <div
                className="h-1 bg-[#7B5C9D] transition-all duration-1000"
                style={{ width: `${completion}%` }}
              />
            </div>
            <p className="mt-5 text-sm text-[#4A4553] leading-relaxed">
              A complete profile makes every recommendation sharper.
            </p>
            <Link
              to="/profile"
              className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#1A1523] hover:text-[#7B5C9D]"
            >
              Complete <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <Stat label="Looks composed" value={loading ? "—" : history.length} icon={Sparkles} />
          <Stat label="Saved outfits" value={loading ? "—" : saved.length} icon={Heart} />
          <Stat label="Wardrobe items" value={loading ? "—" : wardrobe.length} icon={Shirt} />
          <Stat label="Favorite colors" value={(user?.profile?.favorite_colors || []).length} icon={Heart} />
        </div>

        {/* Saved outfits */}
        <div className="mt-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-3">
                Your Archive
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1523]">
                Saved looks
              </h2>
            </div>
            {saved.length > 0 && (
              <span className="text-xs uppercase tracking-[0.2em] text-[#4A4553]">
                {saved.length} pieces
              </span>
            )}
          </div>

          {loading ? (
            <div data-testid="dashboard-loading" className="text-[#9D84B7] text-xs uppercase tracking-[0.3em]">
              Loading your archive…
            </div>
          ) : saved.length === 0 ? (
            <div
              data-testid="dashboard-empty-saved"
              className="bg-white border border-[#E8E2F0] p-12 text-center"
            >
              <p className="text-[#4A4553]">No saved looks yet.</p>
              <Link
                to="/stylist"
                className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#1A1523] hover:text-[#7B5C9D]"
              >
                Compose your first <ArrowUpRight size={12} />
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {saved.slice(0, 3).map((o) => (
                <OutfitCard
                  key={o.id}
                  outfit={o}
                  compact={false}
                  onChange={(updated) => {
                    if (updated === null) {
                      setSaved(saved.filter((x) => x.id !== o.id));
                    } else {
                      setSaved(saved.map((x) => (x.id === o.id ? updated : x)));
                    }
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Recent history */}
        {history.length > 0 && (
          <div className="mt-20">
            <div className="flex items-end justify-between mb-8">
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-3">
                  Recent
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1523]">
                  Recommendation history
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {history.slice(0, 6).map((o) => (
                <div
                  key={o.id}
                  data-testid={`history-thumb-${o.id}`}
                  className="bg-white border border-[#E8E2F0] overflow-hidden"
                >
                  <div className="aspect-[3/4] bg-[#F3EDF7] overflow-hidden">
                    {o.image_data ? (
                      <img src={o.image_data} alt={o.recommendation?.outfit_name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#9D84B7]">
                        <Sparkles size={24} />
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="text-[10px] tracking-[0.25em] uppercase text-[#9D84B7]">
                      {o.request?.occasion}
                    </div>
                    <div className="mt-2 font-serif text-lg text-[#1A1523]">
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

const Stat = ({ label, value, icon: Icon }) => (
  <div data-testid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`} className="bg-white border border-[#E8E2F0] p-6">
    <Icon size={16} className="text-[#9D84B7]" />
    <div className="mt-4 font-serif text-3xl text-[#1A1523]">{value}</div>
    <div className="mt-1 text-[10px] tracking-[0.25em] uppercase text-[#4A4553]">{label}</div>
  </div>
);
