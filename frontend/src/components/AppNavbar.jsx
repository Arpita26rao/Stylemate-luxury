import { Link, NavLink } from "react-router-dom";
import { Sparkles, Shirt, MessageCircle, Heart, Menu, X } from "lucide-react";
import { useState } from "react";

const items = [
  { to: "/stylist", label: "AI Stylist", icon: Sparkles, testid: "appnav-stylist" },
  { to: "/saved", label: "Saved", icon: Heart, testid: "appnav-saved" },
  { to: "/wardrobe", label: "Wardrobe", icon: Shirt, testid: "appnav-wardrobe" },
  { to: "/chat", label: "Chat", icon: MessageCircle, testid: "appnav-chat" },
];

export default function AppNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header data-testid="app-navbar" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" data-testid="appnav-logo" className="flex items-center gap-2 group">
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
        </div>
      )}
    </header>
  );
}
