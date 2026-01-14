import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  item: String,
  quantity: Number,
  threshold: Number
});

export default mongoose.model("Inventory", inventorySchema);
