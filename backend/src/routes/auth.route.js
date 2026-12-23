import express from "express"
import { routeBodyValidation } from "../middlewares/request.middleware.js";
import {
  changePasswordValidator, emailOnlyValidator, loginValidator,
  profileUpdateValidator, resetPasswordValidator, signupValidator, verifyEmailValidator,
} from "../validators/auth.validator.js";
import { isAccountFind, isPasswordMatch, requireAuth, userExist } from "../middlewares/auth.middleware.js";
import authcontroller from "../controllers/auth.controller.js";
import emailController from "../controllers/email.controller.js";



const authRouter = express.Router();

authRouter.post("/signup",routeBodyValidation(signupValidator),userExist,authcontroller.signup);
authRouter.post("/login", routeBodyValidation(loginValidator), isAccountFind, isPasswordMatch, authcontroller.login);
authRouter.post("/logout", authcontroller.logout);
authRouter.get("/me", requireAuth, authcontroller.profile);
authRouter.patch("/me", requireAuth, routeBodyValidation(profileUpdateValidator), authcontroller.updateProfile);
authRouter.post("/change-password", requireAuth, routeBodyValidation(changePasswordValidator), authcontroller.changePassword);
authRouter.post("/send-verification", routeBodyValidation(emailOnlyValidator), emailController.sendVerification);
authRouter.post("/verify-email", routeBodyValidation(verifyEmailValidator), emailController.verifyEmail);
authRouter.post("/forgot-password", routeBodyValidation(emailOnlyValidator), emailController.forgotPassword);
authRouter.post("/reset-password", routeBodyValidation(resetPasswordValidator), emailController.resetPassword);

export default authRouter;
