import Card from "../components/ui/Card";
import ErrorState from "../components/ui/ErrorState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import PageHeader from "../components/ui/PageHeader";
import StatusBadge from "../components/ui/StatusBadge";
import useAsyncData from "../hooks/useAsyncData";
import { fetchMarketPrices } from "../services/api";

function MandiPricesPage() {
  const prices = useAsyncData(fetchMarketPrices);

  return (
    <div>
      <PageHeader
        eyebrow="Market Intelligence"
        title="Mandi prices"
        description="Scan current crop rates across mandis and compare price movement signals before selling."
      />

      <Card title="Live market table" subtitle="Built with reusable card and status components.">
        {prices.loading && <LoadingSpinner label="Loading mandi prices..." />}
        {!prices.loading && prices.error && (
          <ErrorState message={prices.error} onRetry={prices.refetch} />
        )}
        {!prices.loading && !prices.error && (
          prices.data.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-sm text-slate-400">
              No mandi prices are available yet.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-white/10">
              <div className="min-w-[640px]">
                <div className="grid grid-cols-4 bg-white/5 px-4 py-3 text-sm font-medium text-slate-300">
                  <span>Crop</span>
                  <span>Market</span>
                  <span>Price</span>
                  <span>Trend</span>
                </div>
                {prices.data.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-4 items-center gap-3 border-t border-white/10 px-4 py-4 text-sm text-slate-300"
                  >
                    <span className="font-medium text-white">{item.crop}</span>
                    <span>{item.market}</span>
                    <span>{item.price}</span>
                    <StatusBadge
                      label={item.trend}
                      tone={item.trend.startsWith("Up") ? "success" : "warning"}
                    />
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </Card>
    </div>
  );
}

export default MandiPricesPage;
