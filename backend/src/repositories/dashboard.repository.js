import Deposit from "../models/Deposit.js";
import SavingsGoal from "../models/SavingsGoal.js";

export const getDashboardData = async (userId, now = new Date()) => {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11, 1));
  const [goals, monthly] = await Promise.all([
    SavingsGoal.find({ user: userId }).sort({ deadline: 1 }),
    Deposit.aggregate([
      { $match: { user: userId, createdAt: { $gte: start } } },
      { $group: {
        _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
        total: { $sum: "$amount" },
        count: { $sum: 1 },
      } },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]),
  ]);

  const monthlyByKey = new Map(monthly.map((item) => [`${item._id.year}-${item._id.month}`, item]));
  const monthlyDeposits = Array.from({ length: 12 }, (_, offset) => {
    const date = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + offset, 1));
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const item = monthlyByKey.get(`${year}-${month}`);
    return { year, month, total: item?.total ?? 0, count: item?.count ?? 0 };
  });

  const totalSavings = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const completedGoals = goals.filter((goal) => goal.status === "completed").length;
  return {
    totalSavings,
    activeGoals: goals.length - completedGoals,
    completedGoals,
    monthlyDeposits,
    goals: goals.map((goal) => ({
      id: goal._id,
      name: goal.name,
      targetAmount: goal.targetAmount,
      currentAmount: goal.currentAmount,
      remainingAmount: Math.max(0, goal.targetAmount - goal.currentAmount),
      progressPercentage: Math.min(100, (goal.currentAmount / goal.targetAmount) * 100),
      deadline: goal.deadline,
      status: goal.status,
    })),
  };
};
