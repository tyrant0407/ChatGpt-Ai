const express = require("express");
const router = express.Router();
const validation = require("../middlewares/validation.middleware");
const chatController = require("../controllers/chat.controllers");


router.post('/',validation.createChatValidation,chatController.createChatController);

module.exports = router;
