import SavingsGoal from "../models/SavingsGoal.js";

export const createGoal = (data) => SavingsGoal.create(data);
export const findGoals = (userId, filter = {}, sort = { deadline: 1 }) =>
  SavingsGoal.find({ user: userId, ...filter }).sort(sort);
export const findGoal = (userId, goalId) => SavingsGoal.findOne({ _id: goalId, user: userId });
export const updateGoal = (userId, goalId, data) =>
  SavingsGoal.findOneAndUpdate({ _id: goalId, user: userId }, data, { new: true, runValidators: true });
export const deleteGoal = (userId, goalId) => SavingsGoal.findOneAndDelete({ _id: goalId, user: userId });
