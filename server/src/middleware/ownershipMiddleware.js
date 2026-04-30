import ApiError from "../utils/ApiError.js";

export const ensureOwnership = (resourceField) => (req, res, next) => {
  const resourceOwner = req.resource?.[resourceField];
  const ownerId =
    typeof resourceOwner === "object" && resourceOwner?._id
      ? resourceOwner._id.toString()
      : resourceOwner?.toString();

  if (!ownerId || ownerId !== req.user._id.toString()) {
    return next(new ApiError(403, "You can only manage your own resources."));
  }

  next();
};
