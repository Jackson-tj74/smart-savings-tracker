import User from "../models/User.js"

const createUser = (data) => {
  return User.create(data)
}

const findUser = (email) => {
  return User.findOne(email)
}

const findUserById = (id) => User.findById(id);

const updateUserById = (id, data) => User.findByIdAndUpdate(id, data, {
  new: true,
  runValidators: true,
});

export {
    createUser,
    findUser,
    findUserById,
    updateUserById
}
