import { useCallback, useState } from "react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import InputField from "../components/ui/InputField";
import PageHeader from "../components/ui/PageHeader";
import SelectField from "../components/ui/SelectField";
import StatusBadge from "../components/ui/StatusBadge";
import useAsyncData from "../hooks/useAsyncData";
import { fetchCropRecommendations } from "../services/api";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorState from "../components/ui/ErrorState";

const soilTypes = [
  { label: "Loamy Soil", value: "loamy" },
  { label: "Alluvial Soil", value: "alluvial" },
  { label: "Black Soil", value: "black" },
  { label: "Red Soil", value: "red" },
];

function CropRecommendationPage() {
  const [formData, setFormData] = useState({
    location: "Bihar",
    soilType: "loamy",
    season: "Kharif",
    rainfall: "620",
  });
  const [query, setQuery] = useState({
    soilType: "loamy",
    location: "Bihar",
    season: "Kharif",
  });
  const cropData = useAsyncData(
    useCallback(() => fetchCropRecommendations(query), [query])
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setQuery({
      soilType: formData.soilType,
      location: formData.location,
      season: formData.season,
    });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Decision Engine"
        title="Crop recommendation"
        description="Enter local farm conditions and use the recommendation engine to shortlist the best-fit crops for the season."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card title="Field inputs" subtitle="Reusable form controls for crop planning.">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <InputField
              label="Region"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="State or district"
            />
            <SelectField
              label="Soil Type"
              name="soilType"
              value={formData.soilType}
              onChange={handleChange}
              options={soilTypes}
            />
            <InputField
              label="Season"
              name="season"
              value={formData.season}
              onChange={handleChange}
              placeholder="Kharif / Rabi / Zaid"
            />
            <InputField
              label="Expected Rainfall (mm)"
              name="rainfall"
              type="number"
              value={formData.rainfall}
              onChange={handleChange}
              placeholder="620"
            />
            <Button type="submit" className="w-full">
              Generate recommendations
            </Button>
          </form>
        </Card>

        <Card
          title="Recommended crops"
          subtitle="Suggestions are generated through the backend crop recommendation API."
        >
          {cropData.loading && <LoadingSpinner label="Analyzing crop options..." />}
          {!cropData.loading && cropData.error && (
            <ErrorState message={cropData.error} onRetry={cropData.refetch} />
          )}
          {!cropData.loading && !cropData.error && (
            cropData.data.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-sm text-slate-400">
                No crop match found for the selected combination. Try a different season,
                soil type, or location.
              </div>
            ) : (
              <div className="space-y-4">
                {cropData.data.map((crop) => (
                  <div
                    key={crop.id}
                    className="rounded-3xl border border-white/10 bg-slate-950/60 p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-white">{crop.name}</h3>
                        <p className="mt-2 text-sm text-slate-400">{crop.reason}</p>
                      </div>
                      <StatusBadge label={crop.match} />
                    </div>
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-emerald-300/80">
                      Water requirement: {crop.waterRequirement}
                    </p>
                  </div>
                ))}
              </div>
            )
          )}
        </Card>
      </div>
    </div>
  );
}

export default CropRecommendationPage;
