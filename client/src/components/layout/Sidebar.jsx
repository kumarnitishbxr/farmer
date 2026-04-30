import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CloudSun,
  Wheat,
  Landmark,
  ShoppingBag,
  Tractor,
  Sprout,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/crop-recommendation", label: "Crop Recommendation", icon: Wheat },
  { to: "/weather", label: "Weather", icon: CloudSun },
  { to: "/mandi-prices", label: "Mandi Prices", icon: Landmark },
  { to: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  { to: "/equipment-rental", label: "Equipment Rental", icon: Tractor },
];

function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-slate-950/80 px-6 py-8 lg:flex">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-lime-500 text-slate-950">
          <Sprout size={28} />
        </div>
        <div>
          <p className="text-lg font-semibold text-white">AgriNova</p>
          <p className="text-sm capitalize text-slate-400">
            {user?.role || "member"} workspace
          </p>
        </div>
      </div>

      <nav className="mt-10 space-y-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="glass-panel mt-auto p-5">
        <p className="text-xs uppercase tracking-[0.28em] text-amber-300/70">
          Daily Insight
        </p>
        <h3 className="mt-3 text-xl font-semibold text-white">
          Drip irrigation can cut water use by 30%
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          Prioritize high-value crops and monitor soil moisture twice a day for
          better irrigation efficiency.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
