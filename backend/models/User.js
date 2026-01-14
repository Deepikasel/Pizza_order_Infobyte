import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

  isVerified: {
    type: Boolean,
    default: false
  },

  emailToken: String,
   resetPasswordToken: String,
  resetPasswordExpire: Date
});

export default mongoose.model("User", userSchema);
