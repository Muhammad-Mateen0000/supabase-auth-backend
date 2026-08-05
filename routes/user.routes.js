import express from "express";

import {
  signup,
  login,
  forgotPassword,
  getCurrentUser,
} from "../controllers/user.controller.js";

import { authenticateUser } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  signupValidation,
  loginValidation,
  forgotPasswordValidation,
} from "../validations/auth.validation.js";

const router = express.Router();

router.post(
  "/signup",
  signupValidation,
  validate,
  signup
);

router.post(
  "/login",
  loginValidation,
  validate,
  login
);

router.post(
  "/forgot-password",
  forgotPasswordValidation,
  validate,
  forgotPassword
);

router.get(
  "/me",
  authenticateUser,
  getCurrentUser
);

export default router;