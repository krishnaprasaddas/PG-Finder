const router = require("express").Router();
const { getStats, getPGs, getBookings } = require("../controllers/adminController");

router.get("/stats", getStats);
router.get("/pgs", getPGs);
router.get("/bookings", getBookings);

module.exports = router;
