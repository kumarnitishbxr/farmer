import asyncHandler from "../utils/asyncHandler.js";

const samplePrices = [
  { crop: "Wheat", market: "Patna", pricePerQuintal: 2180, trend: "up" },
  { crop: "Rice", market: "Nalanda", pricePerQuintal: 2040, trend: "stable" },
  { crop: "Mustard", market: "Buxar", pricePerQuintal: 6225, trend: "up" },
  { crop: "Potato", market: "Muzaffarpur", pricePerQuintal: 1320, trend: "down" },
];

export const getMandiPrices = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    total: samplePrices.length,
    data: samplePrices,
  });
});
