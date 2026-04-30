import Crop from "../models/Crop.js";
import asyncHandler from "../utils/asyncHandler.js";

const defaultCropRules = [
  {
    name: "Paddy",
    soilTypes: ["clay", "alluvial", "loamy"],
    seasons: ["kharif"],
    locations: ["bihar", "west bengal", "assam", "odisha"],
    notes: "Best suited for high-moisture regions with warm temperatures.",
  },
  {
    name: "Wheat",
    soilTypes: ["loamy", "alluvial"],
    seasons: ["rabi"],
    locations: ["punjab", "haryana", "uttar pradesh", "bihar"],
    notes: "Performs well in cooler conditions with moderate irrigation.",
  },
  {
    name: "Maize",
    soilTypes: ["loamy", "red", "alluvial"],
    seasons: ["kharif", "rabi"],
    locations: ["bihar", "karnataka", "madhya pradesh", "rajasthan"],
    notes: "Adaptable crop with strong feed and food demand.",
  },
  {
    name: "Mustard",
    soilTypes: ["alluvial", "sandy", "loamy"],
    seasons: ["rabi"],
    locations: ["rajasthan", "haryana", "uttar pradesh", "bihar"],
    notes: "Suitable for dry winters and well-drained soils.",
  },
];

export const recommendCrops = asyncHandler(async (req, res) => {
  const soilType = req.body.soilType.toLowerCase();
  const location = req.body.location.toLowerCase();
  const season = req.body.season.toLowerCase();

  const dbMatches = await Crop.find({
    soilTypes: { $in: [soilType] },
    seasons: { $in: [season] },
    locations: { $in: [location] },
  }).select("name soilTypes seasons locations notes waterRequirement");

  const fallbackMatches = defaultCropRules.filter(
    (crop) =>
      crop.soilTypes.includes(soilType) &&
      crop.seasons.includes(season) &&
      crop.locations.includes(location)
  );

  const recommendations = dbMatches.length > 0 ? dbMatches : fallbackMatches;

  res.status(200).json({
    success: true,
    filters: { soilType, location, season },
    total: recommendations.length,
    recommendations,
  });
});
