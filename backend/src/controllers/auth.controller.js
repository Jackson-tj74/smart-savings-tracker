

import { StatusCodes } from "http-status-codes";
import { createUser } from "../repositories/auth.repository.js";
import { hashPassword } from "../utils/password.util.js";
import { handleSuccess,handleError } from "../utils/response.util.js";
import { cookieOptions, generateToken } from "../utils/generate.util.js";


class authcontroller{

   static signup = async (req,res)=> {
    try {
      
      delete req.body.confirmPassword;
      const result = await createUser({
        ...req.body,
        password: hashPassword(req.body.password)});
      return handleSuccess(res,StatusCodes.CREATED,"Account created successfully.",result
);
  } catch (error) { 
    console.log(error)
    return handleError(res,StatusCodes.INTERNAL_SERVER_ERROR,error.message) 
  
  }
  }

  static login = async (req, res) => {
  try {
    const user = req.user;
    const token = generateToken(user?._id);
    res.cookie("token",token, cookieOptions());  
    return handleSuccess(res, StatusCodes.OK, "Login successfully", { token, userType: req.user.role });
  } catch (error) {
    return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
  }
};

  static logout = async (_req, res) => {
    res.clearCookie("token", cookieOptions());
    return handleSuccess(res, StatusCodes.OK, "Logout successfully");
  };
}

export default authcontroller
