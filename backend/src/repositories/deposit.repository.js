import mongoose from "mongoose";
import Deposit from "../models/Deposit.js";
import SavingsGoal from "../models/SavingsGoal.js";

const updateGoalTotal = (goal, currentAmount) => {
  goal.currentAmount = currentAmount;
  goal.status = currentAmount >= goal.targetAmount ? "completed" : "active";
};

export const createDeposit = async (userId, goalId, data) => {
  const session = await mongoose.startSession();
  let result;
  try {
    await session.withTransaction(async () => {
      const goal = await SavingsGoal.findOne({ _id: goalId, user: userId }).session(session);
      if (!goal) return;
      if (data.amount > goal.targetAmount - goal.currentAmount) {
        const error = new Error("Deposit exceeds the remaining goal amount");
        error.statusCode = 400;
        throw error;
      }
      const [deposit] = await Deposit.create([{ user: userId, goal: goalId, ...data }], { session });
      updateGoalTotal(goal, goal.currentAmount + data.amount);
      await goal.save({ session });
      result = deposit;
    });
    return result;
  } finally {
    await session.endSession();
  }
};

export const findDepositsForGoal = (userId, goalId) =>
  Deposit.find({ user: userId, goal: goalId }).sort({ createdAt: -1 });
export const findAllDeposits = (userId) => Deposit.find({ user: userId }).sort({ createdAt: -1 });
export const findDeposit = (userId, depositId) => Deposit.findOne({ _id: depositId, user: userId });

export const updateDeposit = async (userId, depositId, data) => {
  const session = await mongoose.startSession();
  let result;
  try {
    await session.withTransaction(async () => {
      const deposit = await Deposit.findOne({ _id: depositId, user: userId }).session(session);
      if (!deposit) return;
      const goal = await SavingsGoal.findOne({ _id: deposit.goal, user: userId }).session(session);
      if (!goal) return;
      const amount = data.amount ?? deposit.amount;
      const nextTotal = goal.currentAmount - deposit.amount + amount;
      if (nextTotal > goal.targetAmount) {
        const error = new Error("Updated deposit exceeds the remaining goal amount");
        error.statusCode = 400;
        throw error;
      }
      updateGoalTotal(goal, nextTotal);
      await goal.save({ session });
      Object.assign(deposit, data);
      await deposit.save({ session });
      result = deposit;
    });
    return result;
  } finally {
    await session.endSession();
  }
};

export const removeDeposit = async (userId, depositId) => {
  const session = await mongoose.startSession();
  let result;
  try {
    await session.withTransaction(async () => {
      const deposit = await Deposit.findOne({ _id: depositId, user: userId }).session(session);
      if (!deposit) return;
      const goal = await SavingsGoal.findOne({ _id: deposit.goal, user: userId }).session(session);
      if (!goal) return;
      updateGoalTotal(goal, Math.max(0, goal.currentAmount - deposit.amount));
      await goal.save({ session });
      await deposit.deleteOne({ session });
      result = deposit;
    });
    return result;
  } finally {
    await session.endSession();
  }
};
