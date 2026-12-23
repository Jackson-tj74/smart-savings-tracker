import express from "express";
import { routeBodyValidation } from "../middlewares/request.middleware.js";
import { contactValidator } from "../validators/contact.validator.js";
import emailController from "../controllers/email.controller.js";

const contactRouter = express.Router();
contactRouter.post("/", routeBodyValidation(contactValidator), emailController.contact);

export default contactRouter;
