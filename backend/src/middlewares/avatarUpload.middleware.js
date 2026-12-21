import multer from "multer";
import { StatusCodes } from "http-status-codes";
import { handleError } from "../utils/response.util.js";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (!allowedTypes.has(file.mimetype)) {
      const error = new Error("Avatar must be a JPEG, PNG, or WebP image");
      error.statusCode = StatusCodes.BAD_REQUEST;
      return callback(error);
    }
    return callback(null, true);
  },
});

const avatarUpload = (req, res, next) => {
  upload.single("avatar")(req, res, (error) => {
    if (!error) return next();
    const statusCode = error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE"
      ? StatusCodes.PAYLOAD_TOO_LARGE
      : error.statusCode || StatusCodes.BAD_REQUEST;
    return handleError(res, statusCode, error.message);
  });
};

export default avatarUpload;
