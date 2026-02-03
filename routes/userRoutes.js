const router=require("express").Router();
const { search, book } = require("../controllers/userController");

router.get("/search",search);
router.post("/book",book);

module.exports=router;
