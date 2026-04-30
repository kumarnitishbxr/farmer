import Order from "../models/Order.js";
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createProductOrder = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);

  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  if (product.quantity < quantity) {
    throw new ApiError(400, "Requested quantity exceeds available stock.");
  }

  const totalAmount = product.price * quantity;

  const order = await Order.create({
    orderType: "product_purchase",
    user: req.user._id,
    product: product._id,
    quantity,
    totalAmount,
    status: "confirmed",
  });

  product.quantity -= quantity;
  await product.save();

  res.status(201).json({
    success: true,
    message: "Order placed successfully.",
    data: order,
  });
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .populate("product")
    .populate("equipment")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: orders.length,
    data: orders,
  });
});
