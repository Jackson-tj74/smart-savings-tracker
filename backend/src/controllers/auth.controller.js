

import { StatusCodes } from "http-status-codes";
import { createUser } from "../repositories/auth.repository.js";
import { hashPassword } from "../utils/password.util.js";
import { handleSuccess,handleError } from "../utils/response.util.js";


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
}

export default authcontroller
