import User from "../models/User.js";

const TOKEN_EXPIRY_FIELDS = {
  emailVerificationTokenHash: "emailVerificationExpires",
  passwordResetTokenHash: "passwordResetExpires",
};

export const createUser = (data) => User.create(data);

export const findUser = (email) => User.findOne(email);

export const findUserById = (id) => User.findById(id);

export const findUserByIdWithPassword = (id) => User.findById(id).select("+password");

export const findUserByIdWithAvatar = (id) => User.findById(id).select("+avatarPublicId");

export const findUserByTokenHash = (field, tokenHash) => {
  const expiryField = TOKEN_EXPIRY_FIELDS[field];
  if (!expiryField) throw new Error("Unsupported token field");

  return User.findOne({ [field]: tokenHash }).select(`+${field} +${expiryField}`);
};

export const updateUserById = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
