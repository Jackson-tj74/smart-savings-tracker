import express from "express"
import { routeBodyValidation } from "../middlewares/request.middleware.js";
import { profileUpdateValidator, signupValidator } from "../validators/auth.validator.js";
import { isAccountFind, isPasswordMatch, requireAuth, userExist } from "../middlewares/auth.middleware.js";
import authcontroller from "../controllers/auth.controller.js";



const authRouter = express.Router();

authRouter.post("/signup",routeBodyValidation(signupValidator),userExist,authcontroller.signup);
authRouter.post("/login",isAccountFind,isPasswordMatch,authcontroller.login);
authRouter.post("/logout", authcontroller.logout);
authRouter.get("/me", requireAuth, authcontroller.profile);
authRouter.patch("/me", requireAuth, routeBodyValidation(profileUpdateValidator), authcontroller.updateProfile);

export default authRouter;
