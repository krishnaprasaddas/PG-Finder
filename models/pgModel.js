const db = require("../config/db");

exports.addPG = (data, cb) => {
  db.query("INSERT INTO pg SET ?", data, cb);
};

exports.search = (filters, cb) => {
  const {
    state,
    city,
    place,
    rooms,
    minPrice,
    maxPrice,
    date
  } = filters;

  let query = `
    SELECT * FROM pg
    WHERE available_rooms > 0
  `;
  let params = [];

  if (state) { query += " AND state LIKE ?"; params.push(`%${state}%`); }
  if (city) { query += " AND city LIKE ?"; params.push(`%${city}%`); }
  if (place) { query += " AND place LIKE ?"; params.push(`%${place}%`); }
  if (rooms) { query += " AND available_rooms >= ?"; params.push(Number(rooms)); }
  if (minPrice) { query += " AND price >= ?"; params.push(Number(minPrice)); }
  if (maxPrice) { query += " AND price <= ?"; params.push(Number(maxPrice)); }
  if (date) { query += " AND available_from <= ?"; params.push(date); }

  db.query(query, params, cb);
};

exports.bookPG = (pgId, user, cb) => {
  // 1. insert booking
  db.query(
    "INSERT INTO bookings (pg_id, user_name, user_phone, booking_date) VALUES (?,?,?,CURDATE())",
    [pgId, user.name, user.phone],
    (err) => {
      if (err) return cb(err);

      // 2. decrease available rooms
      db.query(
        "UPDATE pg SET available_rooms = available_rooms - 1 WHERE id=? AND available_rooms>0",
        [pgId],
        cb
      );
    }
  );
};
