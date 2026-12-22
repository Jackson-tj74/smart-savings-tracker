import mongoose from "mongoose";

const savingsGoalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  targetAmount: { type: Number, required: true, min: 0.01 },
  currentAmount: { type: Number, default: 0, min: 0 },
  deadline: { type: Date, required: true },
  status: { type: String, enum: ["active", "completed"], default: "active", index: true },
}, { timestamps: true });

savingsGoalSchema.virtual("remainingAmount").get(function () {
  return Math.max(0, this.targetAmount - this.currentAmount);
});
savingsGoalSchema.virtual("progressPercentage").get(function () {
  return Math.min(100, (this.currentAmount / this.targetAmount) * 100);
});
savingsGoalSchema.set("toJSON", { virtuals: true });
savingsGoalSchema.set("toObject", { virtuals: true });

export default mongoose.model("SavingsGoal", savingsGoalSchema);
