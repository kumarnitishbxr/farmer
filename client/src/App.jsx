import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import PublicRoute from "./components/auth/PublicRoute";
import AppLayout from "./components/layout/AppLayout";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import CropRecommendationPage from "./pages/CropRecommendationPage";
import WeatherPage from "./pages/WeatherPage";
import MandiPricesPage from "./pages/MandiPricesPage";
import MarketplacePage from "./pages/MarketplacePage";
import EquipmentRentalPage from "./pages/EquipmentRentalPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/crop-recommendation" element={<CropRecommendationPage />} />
          <Route path="/weather" element={<WeatherPage />} />
          <Route path="/mandi-prices" element={<MandiPricesPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/equipment-rental" element={<EquipmentRentalPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
