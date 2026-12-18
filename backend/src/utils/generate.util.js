import jwt from "jsonwebtoken"
import ENV from "../config/env.js";

function generateToken(userId) {
  if (!ENV.JWT_SECRET_KEY) 
    throw new Error("JWT_SECRET_KEY_KEY is not configured");
    return jwt.sign({ sub: userId }, ENV.JWT_SECRET_KEY, {
    expiresIn: ENV.JWT_EXPIRES_IN || "1d"
  });
}

const cookieOptions = () => ({
  httpOnly: true,
  secure: String(process.env.COOKIE_SECURE).toLowerCase() === "true",
  sameSite: process.env.COOKIE_SAME_SITE || "lax",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/"
});
export { generateToken,cookieOptions}
