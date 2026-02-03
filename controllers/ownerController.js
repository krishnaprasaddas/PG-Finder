const PG = require("../models/pgModel");

exports.addPG = (req, res) => {
  PG.addPG(req.body, () => {
    res.json({ message: "PG Added Successfully" });
  });
};
