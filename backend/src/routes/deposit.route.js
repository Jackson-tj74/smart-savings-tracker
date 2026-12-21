import express from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { routeBodyValidation } from "../middlewares/request.middleware.js";
import { depositUpdateValidator } from "../validators/deposit.validator.js";
import depositController from "../controllers/deposit.controller.js";

const depositRouter = express.Router();
depositRouter.use(requireAuth);
depositRouter.get("/", depositController.history);
depositRouter.get("/:depositId", depositController.get);
depositRouter.patch("/:depositId", routeBodyValidation(depositUpdateValidator), depositController.update);
depositRouter.delete("/:depositId", depositController.remove);

export default depositRouter;
