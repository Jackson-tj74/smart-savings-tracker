
import Joi from "joi";

export const signupValidator = Joi.object({
  firstName: Joi.string()
    .trim()
    .max(80)
    .required()
    .messages({
      "string.base": "First name must be text",
      "string.empty": "First name cannot be empty",
      "string.max": "First name cannot exceed 80 characters",
      "any.required": "First name is required",
    }),

  lastName: Joi.string()
    .trim()
    .max(80)
    .required()
    .messages({
      "string.base": "Last name must be text",
      "string.empty": "Last name cannot be empty",
      "string.max": "Last name cannot exceed 80 characters",
      "any.required": "Last name is required",
    }),

  email: Joi.string()
    .trim()
    .lowercase()
    .email()
    .required()
    .messages({
      "string.base": "Email must be text",
      "string.empty": "Email cannot be empty",
      "string.email": "Email must be a valid email address",
      "any.required": "Email is required",
    }),

  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{8,}$/)
    .required()
    .messages({
      "string.base": "Password must be text",
      "string.empty": "Password cannot be empty",
      "string.min": "Password must have at least 8 characters",
      "string.pattern.base":
        "Password must contain an uppercase letter, lowercase letter, number, and special character",
      "any.required": "Password is required",
    }),

  confirmPassword: Joi.string()
    .valid(Joi.ref("password"))
    .required()
    .messages({
      "string.base": "Confirm password must be text",
      "string.empty": "Confirm password cannot be empty",
      "any.only": "Confirm password must match your password",
      "any.required": "Confirm password is required",
    }),
});

export const loginValidator = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().min(1).required(),
});

export const emailOnlyValidator = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
});

export const verifyEmailValidator = Joi.object({
  token: Joi.string().hex().length(64).required(),
});

export const resetPasswordValidator = Joi.object({
  token: Joi.string().hex().length(64).required(),
  newPassword: Joi.string().min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{8,}$/)
    .required(),
  confirmPassword: Joi.string().valid(Joi.ref("newPassword")).required(),
});

export const profileUpdateValidator = Joi.object({
  firstName: Joi.string().trim().max(80),
  lastName: Joi.string().trim().max(80),
  avatar: Joi.string().uri().allow(""),
}).min(1);

export const changePasswordValidator = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: Joi.string().min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{8,}$/)
    .required(),
  confirmPassword: Joi.string().valid(Joi.ref("newPassword")).required(),
});
