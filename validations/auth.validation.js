import { body } from "express-validator";


// Signup Validation

export const signupValidation = [

  body("first_name")
    .trim()
    .notEmpty()
    .withMessage("First name is required.")
    .isLength({ min: 2 })
    .withMessage(
      "First name must be at least 2 characters long."
    ),


  body("last_name")
    .trim()
    .notEmpty()
    .withMessage("Last name is required.")
    .isLength({ min: 2 })
    .withMessage(
      "Last name must be at least 2 characters long."
    ),



  body("country_code")
    .trim()
    .notEmpty()
    .withMessage("Country code is required."),



  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required.")
    .matches(/^[0-9]{7,12}$/)
    .withMessage(
      "Please enter a valid phone number."
    ),



  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage(
      "Please enter a valid email address."
    )
    .normalizeEmail(),



  body("password")
    .notEmpty()
    .withMessage("Password is required.")
    .isLength({ min: 6 })
    .withMessage(
      "Password must be at least 6 characters long."
    ),

];




// Login Validation

export const loginValidation = [

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage(
      "Please enter a valid email address."
    )
    .normalizeEmail(),



  body("password")
    .notEmpty()
    .withMessage(
      "Password is required."
    ),

];




// Forgot Password Validation

export const forgotPasswordValidation = [

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage(
      "Please enter a valid email address."
    )
    .normalizeEmail(),

];