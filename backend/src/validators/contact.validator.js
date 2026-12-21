import Joi from "joi";

export const contactValidator = Joi.object({
  fullName: Joi.string().trim().min(1).max(120).required(),
  email: Joi.string().trim().email().required(),
  subject: Joi.string().trim().min(1).max(200).required(),
  message: Joi.string().trim().min(1).max(5000).required(),
});
