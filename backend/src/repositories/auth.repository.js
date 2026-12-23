import User from "../models/User.js"

const createUser = (data) => {
  return User.create(data)
}

const findUser = (email) => {
  return User.findOne(email)
}

const findUserById = (id) => User.findById(id);

const findUserByIdWithPassword = (id) => User.findById(id).select("+password");

const findUserByIdWithAvatar = (id) => User.findById(id).select("+avatarPublicId");

const findUserByTokenHash = (field, tokenHash) => {
  if (!["emailVerificationTokenHash", "passwordResetTokenHash"].includes(field)) {
    throw new Error("Unsupported token field");
  }
  return User.findOne({ [field]: tokenHash }).select(`+${field} +${field === "emailVerificationTokenHash" ? "emailVerificationExpires" : "passwordResetExpires"}`);
};

const updateUserById = (id, data) => User.findByIdAndUpdate(id, data, {
  new: true,
  runValidators: true,
});

export {
    createUser,
    findUser,
    findUserById,
    findUserByIdWithPassword,
    findUserByIdWithAvatar,
    findUserByTokenHash,
    updateUserById
}
