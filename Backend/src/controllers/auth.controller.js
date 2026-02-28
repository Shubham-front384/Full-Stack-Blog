const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function handleLoginUser(req, res) {
  const { name, password } = req.body;

  if (name !== process.env.ADMIN_USERNAME) {
    return res.status(401).json({
      msg: "Invalid credentials."
    });
  }

  const hashPassword = await bcrypt.compare(password, process.env.ADMIN_PASS);
  if (!hashPassword) {
    return res.status(401).json({
      msg: "Invalid credentials."
    });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("token", token);
  
  return res.status(200).json({
    msg: "Admin login successfully."
  }); 
}

module.exports = {
  handleLoginUser
}
