import { StatusCodes } from "http-status-codes";
import {
  createUser,
  findUserByIdWithAvatar,
  findUserByIdWithPassword,
  updateUserById,
} from "../repositories/auth.repository.js";
import { deleteAvatar, uploadAvatar as uploadAvatarToCloudinary } from "../services/cloudinary.service.js";
import { comparePassword, hashPassword } from "../utils/password.util.js";
import { cookieOptions, generateToken } from "../utils/generate.util.js";
import { handleError, handleSuccess } from "../utils/response.util.js";
import { sendVerificationEmail } from "../services/emailToken.service.js";

const getProfileData = (user) => {
  const { _id, firstName, lastName, email, role, avatar, createdAt, updatedAt } = user;
  return { id: _id, firstName, lastName, email, role, avatar, createdAt, updatedAt };
};

const hasSupportedImageContent = ({ buffer, mimetype }) => {
  const isJpeg = mimetype === "image/jpeg" && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isPng = mimetype === "image/png" && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const isWebp = mimetype === "image/webp" && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
  return isJpeg || isPng || isWebp;
};

const authController = {
  signup: async (req, res) => {
    try {
      const { confirmPassword: _confirmPassword, ...userData } = req.body;
      const user = await createUser({ ...userData, password: await hashPassword(userData.password) });
      try {
        await sendVerificationEmail(user);
      } catch (error) {
        console.error("Verification email delivery failed:", error.message);
      }
      return handleSuccess(res, StatusCodes.CREATED, "Account created successfully.", {
        user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email },
      });
    } catch (error) {
      console.log(error);
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },

  login: async (req, res) => {
    try {
      const token = generateToken(req.user?._id);
      res.cookie("token", token, cookieOptions());
      return handleSuccess(res, StatusCodes.OK, "Login successfully", { token, userType: req.user.role });
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },

  logout: async (_req, res) => {
    res.clearCookie("token", cookieOptions());
    return handleSuccess(res, StatusCodes.OK, "Logout successfully");
  },

  profile: async (req, res) =>
    handleSuccess(res, StatusCodes.OK, "Profile retrieved successfully", getProfileData(req.user)),

  updateProfile: async (req, res) => {
    try {
      const user = await updateUserById(req.user._id, req.body);
      return handleSuccess(res, StatusCodes.OK, "Profile updated successfully", getProfileData(user));
    } catch (error) {
      return handleError(res, error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },

  uploadAvatar: async (req, res) => {
    if (!req.file) return handleError(res, StatusCodes.BAD_REQUEST, "Avatar image is required in the 'avatar' form field");
    if (!hasSupportedImageContent(req.file)) {
      return handleError(res, StatusCodes.BAD_REQUEST, "Uploaded file content does not match a supported image type");
    }

    let uploaded;
    try {
      uploaded = await uploadAvatarToCloudinary(req.file, req.user._id);
      const user = await findUserByIdWithAvatar(req.user._id);
      if (!user) {
        await deleteAvatar(uploaded.publicId);
        return handleError(res, StatusCodes.NOT_FOUND, "User not found");
      }

      const oldPublicId = user.avatarPublicId;
      user.avatar = uploaded.url;
      user.avatarPublicId = uploaded.publicId;
      await user.save();

      if (oldPublicId && oldPublicId !== uploaded.publicId) {
        try {
          await deleteAvatar(oldPublicId);
        } catch {
          console.error("Previous avatar cleanup failed");
        }
      }
      return handleSuccess(res, StatusCodes.OK, "Avatar uploaded successfully", { avatar: uploaded.url });
    } catch (error) {
      if (uploaded?.publicId) {
        try { await deleteAvatar(uploaded.publicId); } catch { /* preserve the upload error */ }
      }
      return handleError(res, StatusCodes.SERVICE_UNAVAILABLE, "Avatar upload could not be completed");
    }
  },

  changePassword: async (req, res) => {
    try {
      const user = await findUserByIdWithPassword(req.user._id);
      if (!user || !(await comparePassword(req.body.currentPassword, user.password))) {
        return handleError(res, StatusCodes.UNAUTHORIZED, "Current password is incorrect");
      }
      user.password = await hashPassword(req.body.newPassword);
      await user.save();
      res.clearCookie("token", cookieOptions());
      return handleSuccess(res, StatusCodes.OK, "Password updated successfully. Please log in again.");
    } catch (error) {
      return handleError(res, StatusCodes.INTERNAL_SERVER_ERROR, error.message);
    }
  },
};

export default authController;
