import { useCallback, useState } from "react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ErrorState from "../components/ui/ErrorState";
import InputField from "../components/ui/InputField";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import PageHeader from "../components/ui/PageHeader";
import useAsyncData from "../hooks/useAsyncData";
import { fetchWeatherInfo } from "../services/api";

function WeatherPage() {
  const [city, setCity] = useState("Patna");
  const weather = useAsyncData(useCallback(() => fetchWeatherInfo(city), [city]));

  return (
    <div>
      <PageHeader
        eyebrow="Climate Monitor"
        title="Weather intelligence"
        description="Track live local conditions through the backend OpenWeather integration."
        actions={<Button variant="secondary" onClick={weather.refetch}>Refresh</Button>}
      />

      <Card title="Weather search" subtitle="Search by city and fetch weather through the protected backend route.">
        <div className="flex flex-col gap-4 sm:flex-row">
          <InputField
            label="City"
            name="city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Patna"
          />
          <Button className="sm:mt-8 sm:h-[50px]" onClick={weather.refetch}>
            Search
          </Button>
        </div>
      </Card>

      <Card
        className="mt-6"
        title="Current conditions"
        subtitle="Live weather service powered by the backend OpenWeather proxy."
      >
        {weather.loading && <LoadingSpinner label="Fetching weather conditions..." />}
        {!weather.loading && weather.error && (
          <ErrorState message={weather.error} onRetry={weather.refetch} />
        )}
        {!weather.loading && !weather.error && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-sm text-slate-400">Location</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {weather.data.location}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{weather.data.condition}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-sm text-slate-400">Temperature</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {weather.data.temperature}°C
              </h3>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-sm text-slate-400">Humidity</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {weather.data.humidity}%
              </h3>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-sm text-slate-400">Wind</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {weather.data.windSpeed} km/h
              </h3>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

export default WeatherPage;
