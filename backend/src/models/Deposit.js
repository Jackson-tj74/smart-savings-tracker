import mongoose from "mongoose";

const depositSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  goal: { type: mongoose.Schema.Types.ObjectId, ref: "SavingsGoal", required: true, index: true },
  amount: { type: Number, required: true, min: 0.01 },
  note: { type: String, trim: true, maxlength: 500, default: "" },
}, { timestamps: true });

export default mongoose.model("Deposit", depositSchema);
