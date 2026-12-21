
import { findUser } from "../repositories/auth.repository.js";
import { StatusCodes } from "http-status-codes";
import { handleError } from "../utils/response.util.js";
import { comparePassword } from "../utils/password.util.js";
import jwt from "jsonwebtoken";
import ENV from "../config/env.js";
import User from "../models/User.js";


const userExist = async(req,res,next)=>{
    try {
        const {email} = req.body
        const user = await findUser({email})
        if(user){
            return handleError(res,StatusCodes.CONFLICT,"User already exist")
        }
        
        next()

    } catch (error) {
        return handleError(res,StatusCodes.INTERNAL_SERVER_ERROR,error.message)
    }
}


const isAccountFind=async(req,res,next)=>{
  try {
    const user=await findUser({email:req.body.email}).select("+password")
    if(!user){
      return handleError(res,StatusCodes.UNAUTHORIZED,"Invalid Email or Password")
    }
    req.user=user
    return next()
  } catch (error) {
    return handleError(res,StatusCodes.INTERNAL_SERVER_ERROR,error)
  }
}

const isPasswordMatch=async(req,res,next)=>{
try {
  const isMatch= await comparePassword(req.body.password,req.user.password)
  if(!isMatch){
     return handleError(res,StatusCodes.UNAUTHORIZED,"Invalid Email or Password")
  }
  return next()
} catch (error) {
    console.log(error)
   return handleError(res,StatusCodes.INTERNAL_SERVER_ERROR,error)
}
};

const requireAuth = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;
    const bearerToken = authorization?.startsWith("Bearer ")
      ? authorization.slice(7)
      : undefined;
    const cookieToken = req.headers.cookie
      ?.split(";")
      .map((cookie) => cookie.trim())
      .find((cookie) => cookie.startsWith("token="))
      ?.slice("token=".length);
    const token = cookieToken ? decodeURIComponent(cookieToken) : bearerToken;

    if (!token) {
      return handleError(res, StatusCodes.UNAUTHORIZED, "Authentication required");
    }
    if (!ENV.JWT_SECRET_KEY) {
      throw new Error("JWT_SECRET_KEY is not configured");
    }

    const payload = jwt.verify(token, ENV.JWT_SECRET_KEY);
    const user = await User.findById(payload.sub);
    if (!user) {
      return handleError(res, StatusCodes.UNAUTHORIZED, "Invalid authentication token");
    }
    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return handleError(res, StatusCodes.UNAUTHORIZED, "Invalid or expired authentication token");
    }
    return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, "Authentication failed");
  }
};


export {
    userExist,
    isPasswordMatch,
    isAccountFind,
    requireAuth
}
