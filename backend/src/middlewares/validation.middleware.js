const { body, validationResult } = require("express-validator");

const validateResults = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const registerUserValidation = [
  body("userName")
    .isString()
    .withMessage("Username must String")
    .isLength({ min: 3, max: 20 })
    .withMessage("User name  must be between 3 and 20 characters long"),

  body("email").isEmail().withMessage("Invalid email address"),

  body("password")
    .isLength({ min: 6, max: 20 })
    .withMessage("Password must be at least 6 characters long"),

  body("fullName.firstName")
    .isString()
    .withMessage("Firstname must be a string")
    .isLength({ min: 3, max: 50 })
    .withMessage("Firstname must be between 3 and 50 characters long")
    .notEmpty()
    .withMessage("Firstname is required"),

  body("fullName.lastName")
    .isString()
    .withMessage("Lastname must be a string")
    .isLength({ min: 3, max: 50 })
    .withMessage("Lastname must be between 3 and 50 characters long")
    .notEmpty()
    .withMessage("Lastname must be between 3 and 50 characters long"),

  validateResults,
];

const loginUserValidation = [
    body("email").isEmail().withMessage("Invalid email address"),
    body("password").isLength({ min: 6, max: 20 }).withMessage("Password must be at least 6 characters long"),
    validateResults,
]

const createChatValidation = [
    body("title").isString().withMessage("Title must be a string").isLength({ min: 3, max: 50 }).withMessage("Title must be between 3 and 50 characters long"),
    validateResults,
]
module.exports = { registerUserValidation,loginUserValidation,createChatValidation };
