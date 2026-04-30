import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create({
    ...req.body,
    seller: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: product,
  });
});

export const getProducts = asyncHandler(async (req, res) => {
  const { category, location } = req.query;
  const filters = {};

  if (category) {
    filters.category = category;
  }

  if (location) {
    filters.location = new RegExp(location, "i");
  }

  const products = await Product.find(filters)
    .populate("seller", "name email role")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: products.length,
    data: products,
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    "seller",
    "name email role"
  );

  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

export const loadProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  req.resource = product;
  next();
});

export const updateProduct = asyncHandler(async (req, res) => {
  Object.assign(req.resource, req.body);
  await req.resource.save();

  res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: req.resource,
  });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await req.resource.deleteOne();

  res.status(200).json({
    success: true,
    message: "Product deleted successfully.",
  });
});
