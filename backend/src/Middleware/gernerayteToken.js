const jwt = require("jsonwebtoken");
const User = require("../Users/user.modle");

const jwt_SECRT = process.env.jwt_SECRT_Key;

const generateToken = async (user_id) => {
  try {
    const user = await User.findById(user_id);
    if (!user) {
      throw new Error("user not found.");
    }

    const token = jwt.sign({ user_id: user._id, role: user.role }, jwt_SECRT, {
      expiresIn: "1h",
    });
    return token;
  } catch (error) {}
};

module.exports = generateToken