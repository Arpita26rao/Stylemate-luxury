import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, User, Sparkles, Shirt, MessageCircle, LayoutDashboard, Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

const items = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard, testid: "appnav-dashboard" },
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
    <header data-testid="app-navbar" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/dashboard" data-testid="appnav-logo" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center shadow-md shadow-purple-200 group-hover:scale-105 transition-transform">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl text-gray-900 hidden sm:inline">
            Style<span className="text-brand-gradient">Mate</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              data-testid={it.testid}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? "bg-brand-gradient text-white shadow-md shadow-purple-200"
                    : "text-gray-700 hover:bg-purple-50"
                }`
              }
            >
              <it.icon size={16} />
              {it.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="text-sm font-medium text-gray-700 truncate max-w-[160px]">
            Hi, {user?.name?.split(" ")[0] || "friend"} 👋
          </div>
          <button
            data-testid="appnav-logout-btn"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-gray-700 hover:bg-purple-50 transition-colors"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>

        <button
          data-testid="appnav-mobile-toggle"
          onClick={() => setOpen((s) => !s)}
          className="md:hidden p-2 rounded-lg text-gray-700"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-purple-100 bg-white px-4 py-5 space-y-2">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              onClick={() => setOpen(false)}
              data-testid={`mobile-${it.testid}`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                  isActive ? "bg-purple-50 text-purple-700" : "text-gray-700"
                }`
              }
            >
              <it.icon size={16} />
              {it.label}
            </NavLink>
          ))}
          <button
            data-testid="mobile-appnav-logout-btn"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-700"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      )}
    </header>
  );
}
