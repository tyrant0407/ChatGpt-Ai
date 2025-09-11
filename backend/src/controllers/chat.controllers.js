const chatModel = require("../models/chat.model");

const createChatController = async (req, res) => {
  const { title } = req.body;
  try {
    const chat = await chatModel.create({ title, user: req.user.id });
    res.status(201).json({ message: "Chat created successfully", chat });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createChatController };
