import { Sprout, TrendingUp, ShieldCheck } from "lucide-react";
import AuthForm from "../components/forms/AuthForm";

const features = [
  {
    title: "Decision-ready dashboards",
    description: "Turn weather, crop, and pricing signals into daily action.",
    icon: TrendingUp,
  },
  {
    title: "Trusted rural commerce",
    description: "Rent tools, trade produce, and reach verified local buyers.",
    icon: ShieldCheck,
  },
];

function AuthPage({ mode }) {
  return (
    <div className="page-shell flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel relative overflow-hidden p-8 sm:p-10">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-lime-500 text-slate-950">
              <Sprout size={32} />
            </div>
            <p className="mt-8 text-sm uppercase tracking-[0.28em] text-emerald-400/80">
              AgriNova Platform
            </p>
            <h2 className="mt-3 max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Digital tools for farmers, sellers, and rural innovators.
            </h2>
            <p className="mt-5 max-w-2xl text-base text-slate-300">
              A unified dashboard for agriculture planning, mandi intelligence,
              marketplace transactions, and farm equipment rentals.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-3xl border border-white/10 bg-slate-900/70 p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <AuthForm mode={mode} />
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
