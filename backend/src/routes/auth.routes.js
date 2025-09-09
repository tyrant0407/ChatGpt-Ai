const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controllers");
const validation = require("../middlewares/validation.middleware");

router.post(
  "/register",
  validation.registerUserValidation,
  authController.registerController
);

router.post(
    "/login",
    validation.loginUserValidation,
    authController.loginController
)

router.post(
    "/logout",
    authController.logoutController
)
module.exports = router;
