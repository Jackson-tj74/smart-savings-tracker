import jwt from "jsonwebtoken"
import ENV from "../config/env.js";

function generateToken(userId) {
  if (!ENV.JWT_SECRET_KEY) 
    throw new Error("JWT_SECRET_KEY_KEY is not configured");
    return jwt.sign({ sub: userId }, ENV.JWT_SECRET_KEY, {
    expiresIn: ENV.JWT_EXPIRES_IN || "1d"
  });
}

export default generateToken
