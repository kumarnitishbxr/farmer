import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CloudSun,
  Wheat,
  Landmark,
  ShoppingBag,
  Tractor,
} from "lucide-react";

const mobileItems = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/crop-recommendation", label: "Crops", icon: Wheat },
  { to: "/weather", label: "Weather", icon: CloudSun },
  { to: "/mandi-prices", label: "Prices", icon: Landmark },
  { to: "/marketplace", label: "Market", icon: ShoppingBag },
  { to: "/equipment-rental", label: "Rental", icon: Tractor },
];

function MobileNav() {
  return (
    <nav className="fixed bottom-4 left-4 right-4 z-30 rounded-3xl border border-white/10 bg-slate-900/90 p-2 shadow-soft backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-6 gap-1">
        {mobileItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-[11px] font-medium transition ${
                isActive
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default MobileNav;
