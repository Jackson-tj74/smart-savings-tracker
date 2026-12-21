import { StatusCodes } from "http-status-codes";
import {
  createDeposit, findAllDeposits, findDeposit, findDepositsForGoal,
  removeDeposit, updateDeposit,
} from "../repositories/deposit.repository.js";
import { findGoal } from "../repositories/savingsGoal.repository.js";
import { handleError, handleSuccess } from "../utils/response.util.js";

const depositController = {
  create: async (req, res) => {
    try {
      const deposit = await createDeposit(req.user._id, req.params.goalId, req.body);
      if (!deposit) return handleError(res, StatusCodes.NOT_FOUND, "Savings goal not found");
      return handleSuccess(res, StatusCodes.CREATED, "Deposit added", deposit);
    } catch (error) {
      return handleError(res, error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  goalHistory: async (req, res) => {
    try {
      const goal = await findGoal(req.user._id, req.params.goalId);
      if (!goal) return handleError(res, StatusCodes.NOT_FOUND, "Savings goal not found");
      return handleSuccess(res, StatusCodes.OK, "Deposit history retrieved", await findDepositsForGoal(req.user._id, goal._id));
    } catch (error) {
      return handleError(res, error.name === "CastError" ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  history: async (req, res) => {
    try {
      return handleSuccess(res, StatusCodes.OK, "Deposit history retrieved", await findAllDeposits(req.user._id));
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  get: async (req, res) => {
    try {
      const deposit = await findDeposit(req.user._id, req.params.depositId);
      if (!deposit) return handleError(res, StatusCodes.NOT_FOUND, "Deposit not found");
      return handleSuccess(res, StatusCodes.OK, "Deposit retrieved", deposit);
    } catch (error) {
      return handleError(res, error.name === "CastError" ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  update: async (req, res) => {
    try {
      const deposit = await updateDeposit(req.user._id, req.params.depositId, req.body);
      if (!deposit) return handleError(res, StatusCodes.NOT_FOUND, "Deposit not found");
      return handleSuccess(res, StatusCodes.OK, "Deposit updated", deposit);
    } catch (error) {
      return handleError(res, error.statusCode || (error.name === "CastError" ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR), error.message);
    }
  },
  remove: async (req, res) => {
    try {
      const deposit = await removeDeposit(req.user._id, req.params.depositId);
      if (!deposit) return handleError(res, StatusCodes.NOT_FOUND, "Deposit not found");
      return handleSuccess(res, StatusCodes.OK, "Deposit deleted", { id: deposit._id });
    } catch (error) {
      return handleError(res, error.name === "CastError" ? StatusCodes.NOT_FOUND : StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
};

export default depositController;
