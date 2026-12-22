import express from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import dashboardController from "../controllers/dashboard.controller.js";

const dashboardRouter = express.Router();
dashboardRouter.get("/", requireAuth, dashboardController);

export default dashboardRouter;
