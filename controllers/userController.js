const PG = require("../models/pgModel");

exports.search = (req, res) => {
  PG.search(req.query, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.book = (req, res) => {
  const { pgId, name, phone } = req.body;

  PG.bookPG(pgId, { name, phone }, (err) => {
    if (err) return res.status(500).json("Booking failed");
    res.json({ message: "Room booked successfully" });
  });
};
