import jwt from "jsonwebtoken";
import { createHash, randomBytes } from "node:crypto";
import ENV from "../config/env.js";

function generateToken(userId) {
  if (!ENV.JWT_SECRET_KEY) 
    throw new Error("JWT_SECRET_KEY_KEY is not configured");
    return jwt.sign({ sub: userId }, ENV.JWT_SECRET_KEY, {
    expiresIn: ENV.JWT_EXPIRES_IN || "1d"
  });
}

function generateOneTimeToken() {
  const token = randomBytes(32).toString("hex");
  return {
    token,
    tokenHash: createHash("sha256").update(token).digest("hex"),
  };
}

const cookieOptions = () => ({
  httpOnly: true,
  secure: String(process.env.COOKIE_SECURE).toLowerCase() === "true",
  sameSite: process.env.COOKIE_SAME_SITE || "lax",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/"
});
export { generateToken, generateOneTimeToken, cookieOptions }
