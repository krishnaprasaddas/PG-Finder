const db = require("../config/db");

exports.getStats = (req, res) => {
  db.query(
    `
    SELECT 
      (SELECT COUNT(*) FROM users) AS users,
      (SELECT COUNT(*) FROM pg) AS pgs,
      (SELECT COUNT(*) FROM bookings) AS bookings
    `,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
};

exports.getPGs = (req, res) => {
  db.query("SELECT * FROM pg", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.getBookings = (req, res) => {
  db.query(
    `SELECT b.id, p.name AS pg, b.user_name, b.user_phone, b.booking_date
     FROM bookings b
     JOIN pg p ON b.pg_id = p.id`,
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};
