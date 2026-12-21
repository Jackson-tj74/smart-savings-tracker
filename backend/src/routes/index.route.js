import express from "express"
import authRouter from "./auth.route.js";
import savingsGoalRouter from "./savingsGoal.route.js";
import depositRouter from "./deposit.route.js";
import dashboardRouter from "./dashboard.route.js";
import contactRouter from "./contact.route.js";


const mainRouter = express.Router();

mainRouter.use("/auth",authRouter);
mainRouter.use("/goals", savingsGoalRouter);
mainRouter.use("/deposits", depositRouter);
mainRouter.use("/dashboard", dashboardRouter);
mainRouter.use("/contact", contactRouter);

export default mainRouter;
