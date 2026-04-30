import { useCallback } from "react";
import { ArrowRight, CloudRain, Coins, Leaf } from "lucide-react";
import Card from "../components/ui/Card";
import StatCard from "../components/ui/StatCard";
import StatusBadge from "../components/ui/StatusBadge";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorState from "../components/ui/ErrorState";
import PageHeader from "../components/ui/PageHeader";
import { useAuth } from "../context/AuthContext";
import useAsyncData from "../hooks/useAsyncData";
import {
  fetchCropRecommendations,
  fetchEquipmentRentals,
  fetchMarketPrices,
  fetchMarketplaceProducts,
  fetchWeatherInfo,
} from "../services/api";
import { quickActions } from "../data/navigation";

function DashboardPage() {
  const { user } = useAuth();
  const weather = useAsyncData(useCallback(() => fetchWeatherInfo("Patna"), []));
  const crops = useAsyncData(
    useCallback(
      () =>
        fetchCropRecommendations({
          soilType: "loamy",
          location: "Bihar",
          season: "Kharif",
        }),
      []
    )
  );
  const prices = useAsyncData(fetchMarketPrices);
  const products = useAsyncData(fetchMarketplaceProducts);
  const equipment = useAsyncData(fetchEquipmentRentals);

  const isLoading = weather.loading || crops.loading || prices.loading;
  const hasError = weather.error || crops.error || prices.error;

  return (
    <div>
      <PageHeader
        eyebrow="Command Center"
        title="Farm operations dashboard"
        description="Monitor weather patterns, recommended crops, and live mandi signals from a single responsive dashboard."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Active listings"
          value={String(products.data?.length ?? 0)}
          change={user?.role === "farmer" ? "Your market inventory" : "Products available"}
          accent="emerald"
        />
        <StatCard
          label="Equipment ready"
          value={String(equipment.data?.length ?? 0)}
          change="Available to rent"
          accent="amber"
        />
        <StatCard
          label="Market alerts"
          value={String(prices.data?.length ?? 0)}
          change="Tracked mandi prices"
          accent="sky"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <Card
            title="Daily overview"
            subtitle="Live farm signals generated from the connected backend services."
          >
            {isLoading && <LoadingSpinner label="Loading dashboard intelligence..." />}

            {!isLoading && hasError && (
              <ErrorState
                message={hasError}
                onRetry={() => {
                  weather.refetch();
                  crops.refetch();
                  prices.refetch();
                }}
              />
            )}

            {!isLoading && !hasError && (
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <div className="flex items-center gap-3">
                    <CloudRain className="text-sky-300" />
                    <p className="text-sm text-slate-400">Weather</p>
                  </div>
                  <h3 className="mt-4 text-3xl font-semibold text-white">
                    {weather.data.temperature}°C
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {weather.data.condition} in {weather.data.location}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <div className="flex items-center gap-3">
                    <Leaf className="text-emerald-300" />
                    <p className="text-sm text-slate-400">Suggested crop</p>
                  </div>
                  <h3 className="mt-4 text-3xl font-semibold text-white">
                    {crops.data[0]?.name || "No match"}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {crops.data[0]?.match || "Try adjusting filters"}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <div className="flex items-center gap-3">
                    <Coins className="text-amber-300" />
                    <p className="text-sm text-slate-400">Top mandi price</p>
                  </div>
                  <h3 className="mt-4 text-3xl font-semibold text-white">
                    {prices.data[0]?.price || "N/A"}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {prices.data[0]
                      ? `${prices.data[0].crop} in ${prices.data[0].market}`
                      : "No pricing data"}
                  </p>
                </div>
              </div>
            )}
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Suggested crops" subtitle="Recommendations based on soil and climate signals.">
              {crops.loading && <LoadingSpinner label="Loading crop suggestions..." />}
              {!crops.loading && crops.error && (
                <ErrorState message={crops.error} onRetry={crops.refetch} />
              )}
              {!crops.loading && !crops.error && (
                crops.data.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-sm text-slate-400">
                    No crop recommendations available for the default dashboard filters.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {crops.data.map((crop) => (
                      <div
                        key={crop.id}
                        className="rounded-3xl border border-white/10 bg-slate-950/60 p-4"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-lg font-semibold text-white">{crop.name}</h3>
                          <StatusBadge label={crop.match} />
                        </div>
                        <p className="mt-3 text-sm text-slate-400">{crop.reason}</p>
                      </div>
                    ))}
                  </div>
                )
              )}
            </Card>

            <Card title="Mandi prices" subtitle="Key crop price signals from local markets.">
              {prices.loading && <LoadingSpinner label="Loading market prices..." />}
              {!prices.loading && prices.error && (
                <ErrorState message={prices.error} onRetry={prices.refetch} />
              )}
              {!prices.loading && !prices.error && (
                prices.data.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-sm text-slate-400">
                    No mandi pricing is available right now.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {prices.data.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-4"
                      >
                        <div>
                          <h3 className="text-base font-semibold text-white">{item.crop}</h3>
                          <p className="mt-1 text-sm text-slate-400">{item.market}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-white">{item.price}</p>
                          <p className="mt-1 text-sm text-emerald-300">{item.trend}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <Card title="Quick actions" subtitle="Useful next steps for operators and farmers.">
            <div className="space-y-4">
              {quickActions.map((action) => (
                <button
                  key={action.title}
                  type="button"
                  className="flex w-full items-center justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-4 text-left transition hover:border-emerald-400/40"
                >
                  <div>
                    <h3 className="text-base font-semibold text-white">{action.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{action.description}</p>
                  </div>
                  <ArrowRight className="text-slate-500" size={18} />
                </button>
              ))}
            </div>
          </Card>

          <Card title="Weather snapshot" subtitle="Key atmospheric signals for the next 24 hours.">
            {weather.loading && <LoadingSpinner label="Loading weather data..." />}
            {!weather.loading && weather.error && (
              <ErrorState message={weather.error} onRetry={weather.refetch} />
            )}
            {!weather.loading && !weather.error && (
              <div className="space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-sm text-slate-400">Humidity</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {weather.data.humidity}%
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-sm text-slate-400">Wind Speed</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {weather.data.windSpeed} km/h
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-sm text-slate-400">Rainfall chance</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {weather.data.rainfallChance}%
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
