const jwt = require("jsonwebtoken");

async function identifyUser(req, res, next) {
  let token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      msg: "Unauthorize access. Token expire"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (err) {
    console.error("Token err: ", err.message);
    return res.status(401).json({
      msg: "Invalid or expired token."
    });
  }
}

module.exports = identifyUser;
