
import { findUser } from "../repositories/auth.repository.js";
import { StatusCodes } from "http-status-codes";
import { handleError } from "../utils/response.util.js";
import { comparePassword } from "../utils/password.util.js";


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
}


export {
    userExist,
    isPasswordMatch,
    isAccountFind
}