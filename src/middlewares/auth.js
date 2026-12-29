var jwt = require("jsonwebtoken");
const User = require("../models/user");
const jwtSecret = require("../config/jwt");

const userAuth = async (req, res, next) => {
  try {
    // read the token
    const { token } = req.cookies;
    //validate the token
    if(!token){
      return res.status(401).send("Pleaase log in");
    }

    const decoded = await jwt.verify(token, jwtSecret);
    const { _id } = decoded;

    // find the user in Database
    const user = await User.findById(_id);

    if (!user) {
      return res.status(401).send("Please log in");
    }

    // pass execution to next callback function
    req.user = user;
    next();
  } catch (err) {
    // expired, malformed or tampered token
    if (err instanceof jwt.JsonWebTokenError) {
      return res.status(401).send("Please log in");
    }
    res.status(500).send("ERROR : " + err.message);
  }
};

module.exports = { userAuth };
