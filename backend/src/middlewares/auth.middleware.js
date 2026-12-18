
import { findUser } from "../repositories/auth.repository.js";
import { StatusCodes } from "http-status-codes";
import { handleError } from "../utils/response.util.js";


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
export {
    userExist
}