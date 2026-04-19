const bcrypt = require("bcrypt");
const { Schema, model } = require("mongoose");

const userShecma = new Schema({
  id: {type: String, default: "1" },
  username: { type: String, require: true, unique: true },
  email: { type: String, require: true, unique: true },
  password: { type: String, require: true },
  role: { type: String, default: "user" },
  profileImage: String,
  bio: { type: String, maxlength: 200 },
  profession: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

//hashing passwords
userShecma.pre("save", async function (next) {
  const user = this;
  if (!user.isModified("password")) return next();
  const hashedPassword = await bcrypt.hash(user.password, 10);
  user.password = hashedPassword;
  next();
});

//math password

userShecma.methods.comparePassword = function (Loginpasword) {
  return bcrypt.compare(Loginpasword, this.password);
};

const User = new model("User", userShecma);
module.exports = User;
