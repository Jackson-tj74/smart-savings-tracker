import Joi from "joi";

export const createGoalValidator = Joi.object({
  name: Joi.string().trim().min(1).max(120).required(),
  targetAmount: Joi.number().positive().required(),
  deadline: Joi.date().greater("now").required(),
});

export const updateGoalValidator = Joi.object({
  name: Joi.string().trim().min(1).max(120),
  targetAmount: Joi.number().positive(),
  deadline: Joi.date().greater("now"),
}).min(1);
