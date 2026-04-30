import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    seasons: {
      type: [String],
      default: [],
    },
    soilTypes: {
      type: [String],
      default: [],
    },
    locations: {
      type: [String],
      default: [],
    },
    waterRequirement: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const Crop = mongoose.model("Crop", cropSchema);

export default Crop;
