import { StatusCodes } from "http-status-codes";
import { createGoal, deleteGoal, findGoal, findGoals, updateGoal } from "../repositories/savingsGoal.repository.js";
import { handleError, handleSuccess } from "../utils/response.util.js";

const savingsGoalController = {
  create: async (req, res) => {
    try {
      const goal = await createGoal({ ...req.body, user: req.user._id });
      return handleSuccess(res, StatusCodes.CREATED, "Savings goal created", goal);
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  list: async (req, res) => {
    try {
      const filter = {};
      if (req.query.status) filter.status = req.query.status;
      const sort = req.query.sort === "deadline-desc" ? { deadline: -1 } : { deadline: 1 };
      const goals = await findGoals(req.user._id, filter, sort);
      return handleSuccess(res, StatusCodes.OK, "Savings goals retrieved", goals);
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  get: async (req, res) => {
    try {
      const goal = await findGoal(req.user._id, req.params.goalId);
      if (!goal) return handleError(res, StatusCodes.NOT_FOUND, "Savings goal not found");
      return handleSuccess(res, StatusCodes.OK, "Savings goal retrieved", goal);
    } catch (error) {
      return handleError(res, error.name === "CastError" ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  update: async (req, res) => {
    try {
      const goal = await findGoal(req.user._id, req.params.goalId);
      if (!goal) return handleError(res, StatusCodes.NOT_FOUND, "Savings goal not found");
      if (req.body.targetAmount !== undefined && req.body.targetAmount < goal.currentAmount) {
        return handleError(res, StatusCodes.BAD_REQUEST, "Target amount cannot be less than the amount saved");
      }
      Object.assign(goal, req.body);
      goal.status = goal.currentAmount >= goal.targetAmount ? "completed" : "active";
      await goal.save();
      return handleSuccess(res, StatusCodes.OK, "Savings goal updated", goal);
    } catch (error) {
      return handleError(res, error.name === "CastError" ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  remove: async (req, res) => {
    try {
      const goal = await deleteGoal(req.user._id, req.params.goalId);
      if (!goal) return handleError(res, StatusCodes.NOT_FOUND, "Savings goal not found");
      return handleSuccess(res, StatusCodes.OK, "Savings goal deleted", { id: goal._id });
    } catch (error) {
      return handleError(res, error.name === "CastError" ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
};

export default savingsGoalController;
