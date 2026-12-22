import Joi from "joi";

export const depositValidator = Joi.object({
  amount: Joi.number().positive().required(),
  note: Joi.string().trim().max(500).allow("").default(""),
});

export const depositUpdateValidator = Joi.object({
  amount: Joi.number().positive(),
  note: Joi.string().trim().max(500).allow(""),
}).min(1);
