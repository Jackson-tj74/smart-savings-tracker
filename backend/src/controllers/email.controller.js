import { createHash } from "node:crypto";
import { StatusCodes } from "http-status-codes";
import { findUser, findUserByTokenHash } from "../repositories/auth.repository.js";
import { generateOneTimeToken } from "../utils/generate.util.js";
import { hashPassword } from "../utils/password.util.js";
import { handleError, handleSuccess } from "../utils/response.util.js";
import { sendEmail } from "../services/sendEmail.service.js";

const clientLink = (path, token) => {
  const clientUrl = process.env.CLIENT_URL;
  if (!clientUrl) throw new Error("CLIENT_URL is not configured");
  const url = new URL(clientUrl);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("CLIENT_URL must use HTTP or HTTPS");
  url.pathname = `${url.pathname.replace(/\/$/, "")}/${path}`;
  url.searchParams.set("token", token);
  return url.toString();
};

const genericEmailMessage = "If the account is eligible, an email will be sent shortly.";

const emailController = {
  sendVerification: async (req, res) => {
    try {
      const user = await findUser({ email: req.body.email });
      if (user && !user.emailVerified) {
        const { token, tokenHash } = generateOneTimeToken();
        user.emailVerificationTokenHash = tokenHash;
        user.emailVerificationExpires = new Date(Date.now() + 60 * 60 * 1000);
        await user.save();
        try {
          await sendEmail({
            action: "verify-account",
            receiverEmail: user.email,
            link: clientLink("verify-email", token),
          });
        } catch {
          console.error("Verification email delivery failed");
        }
      }
      return handleSuccess(res, StatusCodes.OK, genericEmailMessage);
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  verifyEmail: async (req, res) => {
    try {
      const tokenHash = createHash("sha256").update(req.body.token).digest("hex");
      const user = await findUserByTokenHash("emailVerificationTokenHash", tokenHash);
      if (!user || !user.emailVerificationExpires || user.emailVerificationExpires <= new Date()) {
        return handleError(res, StatusCodes.BAD_REQUEST, "Verification token is invalid or expired");
      }
      user.emailVerified = true;
      user.emailVerificationTokenHash = undefined;
      user.emailVerificationExpires = undefined;
      await user.save();
      return handleSuccess(res, StatusCodes.OK, "Email verified successfully");
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  forgotPassword: async (req, res) => {
    try {
      const user = await findUser({ email: req.body.email });
      if (user) {
        const { token, tokenHash } = generateOneTimeToken();
        user.passwordResetTokenHash = tokenHash;
        user.passwordResetExpires = new Date(Date.now() + 30 * 60 * 1000);
        await user.save();
        try {
          await sendEmail({
            action: "forgot-password",
            receiverEmail: user.email,
            link: clientLink("reset-password", token),
          });
        } catch {
          // Keep the same public response for known and unknown email addresses.
        }
      }
      return handleSuccess(res, StatusCodes.OK, genericEmailMessage);
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  resetPassword: async (req, res) => {
    try {
      const tokenHash = createHash("sha256").update(req.body.token).digest("hex");
      const user = await findUserByTokenHash("passwordResetTokenHash", tokenHash);
      if (!user || !user.passwordResetExpires || user.passwordResetExpires <= new Date()) {
        return handleError(res, StatusCodes.BAD_REQUEST, "Password reset token is invalid or expired");
      }
      user.password = await hashPassword(req.body.newPassword);
      user.passwordResetTokenHash = undefined;
      user.passwordResetExpires = undefined;
      await user.save();
      return handleSuccess(res, StatusCodes.OK, "Password reset successfully");
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
  contact: async (req, res) => {
    try {
      const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;
      if (!receiverEmail) {
        return handleError(res, StatusCodes.SERVICE_UNAVAILABLE, "Contact email is not configured");
      }
      await sendEmail({ action: "contact-us", receiverEmail, ...req.body });
      return handleSuccess(res, StatusCodes.OK, "Contact message sent successfully");
    } catch (error) {
      return handleError(res, StatusCodes.SERVICE_UNAVAILABLE, "Contact message could not be sent");
    }
  },
};

export default emailController;
