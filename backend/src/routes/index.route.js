import express from "express"
import authRouter from "./auth.route.js";
import savingsGoalRouter from "./savingsGoal.route.js";


const mainRouter = express.Router();

mainRouter.use("/auth",authRouter);
mainRouter.use("/goals", savingsGoalRouter);

export default mainRouter;
