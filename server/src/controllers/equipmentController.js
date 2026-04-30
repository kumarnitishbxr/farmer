import Equipment from "../models/Equipment.js";
import Order from "../models/Order.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createEquipment = asyncHandler(async (req, res) => {
  const equipment = await Equipment.create({
    ...req.body,
    owner: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Equipment listed successfully.",
    data: equipment,
  });
});

export const getEquipmentList = asyncHandler(async (req, res) => {
  const filters = {};

  if (req.query.available === "true") {
    filters.isAvailable = true;
  }

  const equipment = await Equipment.find(filters)
    .populate("owner", "name email role")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: equipment.length,
    data: equipment,
  });
});

export const loadEquipment = asyncHandler(async (req, res, next) => {
  const equipment = await Equipment.findById(req.params.id);

  if (!equipment) {
    throw new ApiError(404, "Equipment not found.");
  }

  req.resource = equipment;
  next();
});

export const updateEquipment = asyncHandler(async (req, res) => {
  Object.assign(req.resource, req.body);
  await req.resource.save();

  res.status(200).json({
    success: true,
    message: "Equipment updated successfully.",
    data: req.resource,
  });
});

export const deleteEquipment = asyncHandler(async (req, res) => {
  await req.resource.deleteOne();

  res.status(200).json({
    success: true,
    message: "Equipment deleted successfully.",
  });
});

export const rentEquipment = asyncHandler(async (req, res) => {
  if (!req.resource.isAvailable) {
    throw new ApiError(400, "Equipment is currently unavailable.");
  }

  const rentalDays = Number(req.body.rentalDays);
  const totalAmount = req.resource.rentalPricePerDay * rentalDays;

  const order = await Order.create({
    orderType: "equipment_rental",
    user: req.user._id,
    equipment: req.resource._id,
    rentalDays,
    totalAmount,
    status: "confirmed",
  });

  req.resource.isAvailable = false;
  await req.resource.save();

  res.status(201).json({
    success: true,
    message: "Equipment rented successfully.",
    data: order,
  });
});
