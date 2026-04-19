const jwt = require("jsonwebtoken");

const jwt_SECRT = process.env.jwt_SECRT_Key;

const verifyToken = (req, res, next) => {
  try {
     const token = req.cookies.token;
    // const token = req.headers["authorization"].split(" ")[1]

    if (!token) {
      return res.status(401).send({ message: "Invalid token" });
    }
    const decoded = jwt.verify(token, jwt_SECRT);
    if (!decoded) {
      return res.status(401).send({ message: "Invalid token or not valid" });
    }
    req.userId = decoded.userId;
    req.role = decoded.role;
    next();
  } catch (error) {
    console.error("error while verifing token" , error)
    res.status(401).send({message:"Error while verifing token"})
  }
};

module.exports = verifyToken;
