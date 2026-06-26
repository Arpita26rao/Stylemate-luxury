import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, User, Sparkles, Shirt, MessageCircle, LayoutDashboard, Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, testid: "appnav-dashboard" },
  { to: "/stylist", label: "AI Stylist", icon: Sparkles, testid: "appnav-stylist" },
  { to: "/wardrobe", label: "Wardrobe", icon: Shirt, testid: "appnav-wardrobe" },
  { to: "/chat", label: "Chat", icon: MessageCircle, testid: "appnav-chat" },
  { to: "/profile", label: "Profile", icon: User, testid: "appnav-profile" },
];

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const onLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header
      data-testid="app-navbar"
      className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-[#E8E2F0]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/dashboard" data-testid="appnav-logo" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl text-[#1A1523]">StyleMate</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] hidden sm:block">
            Atelier
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              data-testid={it.testid}
              className={({ isActive }) =>
                `text-xs tracking-[0.2em] uppercase transition-colors ${
                  isActive ? "text-[#1A1523]" : "text-[#4A4553] hover:text-[#1A1523]"
                }`
              }
            >
              {it.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <div className="text-xs text-[#4A4553]">
            {user?.name || user?.email}
          </div>
          <button
            data-testid="appnav-logout-btn"
            onClick={onLogout}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#1A1523] hover:text-[#7B5C9D] transition-colors"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>

        <button
          data-testid="appnav-mobile-toggle"
          onClick={() => setOpen((s) => !s)}
          className="md:hidden text-[#1A1523]"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E8E2F0] bg-white px-6 py-6 space-y-4">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              onClick={() => setOpen(false)}
              data-testid={`mobile-${it.testid}`}
              className="flex items-center gap-3 text-sm text-[#1A1523]"
            >
              <it.icon size={16} className="text-[#9D84B7]" />
              {it.label}
            </NavLink>
          ))}
          <button
            data-testid="mobile-appnav-logout-btn"
            onClick={onLogout}
            className="flex items-center gap-3 text-sm text-[#1A1523]"
          >
            <LogOut size={16} className="text-[#9D84B7]" />
            Sign out
          </button>
        </div>
      )}
    </header>
  );
}
