const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Krishna@894",
  database: "pgfinder"
});

db.connect(err=>{
  if(err) throw err;
  console.log("DB Connected");
});

module.exports=db;
