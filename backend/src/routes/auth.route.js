import express from "express"
import { routeBodyValidation } from "../middlewares/request.middleware.js";
import {  signupValidator } from "../validators/auth.validator.js";
import { isAccountFind, isPasswordMatch, userExist } from "../middlewares/auth.middleware.js";
import authcontroller from "../controllers/auth.controller.js";



const authRouter = express.Router();

authRouter.post("/signup",routeBodyValidation(signupValidator),userExist,authcontroller.signup);
authRouter.post("/login",isAccountFind,isPasswordMatch,authcontroller.login);
authRouter.post("/logout", authcontroller.logout);

export default authRouter;
