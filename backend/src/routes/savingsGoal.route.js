import express from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { routeBodyValidation } from "../middlewares/request.middleware.js";
import { createGoalValidator, updateGoalValidator } from "../validators/savingsGoal.validator.js";
import savingsGoalController from "../controllers/savingsGoal.controller.js";

const savingsGoalRouter = express.Router();
savingsGoalRouter.use(requireAuth);
savingsGoalRouter.post("/", routeBodyValidation(createGoalValidator), savingsGoalController.create);
savingsGoalRouter.get("/", savingsGoalController.list);
savingsGoalRouter.get("/:goalId", savingsGoalController.get);
savingsGoalRouter.patch("/:goalId", routeBodyValidation(updateGoalValidator), savingsGoalController.update);
savingsGoalRouter.delete("/:goalId", savingsGoalController.remove);

export default savingsGoalRouter;
