import { Search, Bell, LogOut, Sprout } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-emerald-400/80">
            Smart Agriculture Hub
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-white">
            FoodTech & Rural Innovation Platform
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">
            <Search size={18} className="text-slate-500" />
            <input
              type="text"
              placeholder="Search crops, tools, markets..."
              className="w-full bg-transparent outline-none placeholder:text-slate-500 sm:w-72"
            />
          </label>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-2xl border border-white/10 bg-slate-900/80 p-3 text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
            >
              <Bell size={18} />
            </button>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <Sprout size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{user?.name || "User"}</p>
                <p className="text-xs capitalize text-slate-400">
                  {user?.role || "member"}
                </p>
              </div>
            </div>

            <Button variant="ghost" className="px-3 py-3" onClick={logout}>
              <LogOut size={18} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
