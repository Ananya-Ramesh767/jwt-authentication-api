import Joi from "joi";

export const registration_valid = Joi.object({
  user_name: Joi.string().min(3).max(100).required().messages({
    "string.empty": "User name is required",
    "string.min": "Minimum length is 3",
    "string.max": "Maximum length is till 100",
    "any.required": "User name is required",
  }),
  email: Joi.string().email().min(3).max(100).required().messages({
    "string.empty": "Email is required",
    "string.min": "Minimum length is 3",
    "string.max": "Maximum length is till 100",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(12).max(14).required().messages({
    "string.empty": "Password is required",
    "string.min": "Minimum 12 charaters required",
    "string.max": "Maximum only 14 characters required.",
  }),
});

export const login_valid = Joi.object({
  email: Joi.string().email().min(3).max(100).required().messages({
    "string.empty": "Email is required",
    "string.min": "Minimum length is 3",
    "string.max": "Maximum length is till 100",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(12).max(14).required().messages({
    "string.empty": "Password is required",
    "string.min": "Minimum 12 charaters required",
    "string.max": "Maximum only 14 characters required.",
  }),
});

// export const logout_valid = Joi.object({
//   user_id: Joi.string().required().messages({
//     "string.empty": "User id required ",
//   }),
//   access_token: Joi.string().required().messages({
//     "string.empty": "User id required ",
//   }),
// });
