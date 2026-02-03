const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  const hash = await bcrypt.hash(password, 10);

  User.create({ name, email, password: hash, role }, () => {
    res.json({ message: "Registered successfully" });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  User.findByEmail(email, async (err, result) => {
    if (!result.length) return res.status(400).json("User not found");

    const ok = await bcrypt.compare(password, result[0].password);
    if (!ok) return res.status(400).json("Wrong password");

    const token = jwt.sign(
      { id: result[0].id, role: result[0].role },
      process.env.JWT_SECRET
    );

    res.json({ token, role: result[0].role });
  });
};
