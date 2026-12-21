import { v2 as cloudinary } from "cloudinary";
import ENV from "../config/env.js";

const getCloudinary = () => {
  const { Cloudinary_Cloud_Name, Cloudinary_Api_Key, Cloudinary_Api_Secret } = ENV;
  if (!Cloudinary_Cloud_Name || !Cloudinary_Api_Key || !Cloudinary_Api_Secret) {
    throw new Error("Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.");
  }
  cloudinary.config({
    cloud_name: Cloudinary_Cloud_Name,
    api_key: Cloudinary_Api_Key,
    api_secret: Cloudinary_Api_Secret,
    secure: true,
  });
  return cloudinary;
};

export const uploadAvatar = (file, userId) => new Promise((resolve, reject) => {
  const client = getCloudinary();
  const uploadStream = client.uploader.upload_stream({
    folder: "smart-savings-tracker/avatars",
    public_id: `user-${userId}-${Date.now()}`,
    resource_type: "image",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 512, height: 512, crop: "limit" }],
  }, (error, result) => {
    if (error) return reject(error);
    return resolve({ url: result.secure_url, publicId: result.public_id });
  });
  uploadStream.end(file.buffer);
});

export const deleteAvatar = (publicId) => {
  if (!publicId) return Promise.resolve();
  return getCloudinary().uploader.destroy(publicId, { resource_type: "image" });
};
