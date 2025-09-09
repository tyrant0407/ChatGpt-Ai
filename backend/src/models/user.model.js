const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: { type: String, required: true, unique: true },
  fullName: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
  },
  email: { type: String, required: true, unique: true },
  password: { type: String ,select:false },
  role: { type: String, enum: ["user", "plus"], default: "user" },
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
