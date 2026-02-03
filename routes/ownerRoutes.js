const router = require("express").Router();
const { addPG } = require("../controllers/ownerController");

router.post("/addpg", addPG);

module.exports = router;
