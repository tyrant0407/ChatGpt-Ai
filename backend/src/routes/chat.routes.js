const express = require("express");
const router = express.Router();
const validation = require("../middlewares/validation.middleware");
const chatController = require("../controllers/chat.controllers");
const authMiddleware = require("../middlewares/auth.middleware");

router.post(
  "/",
  authMiddleware.authUser,
  validation.createChatValidation,
  chatController.createChatController
);

module.exports = router;
