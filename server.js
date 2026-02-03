require("dotenv").config();
const express=require("express");
const cors=require("cors");

const authRoutes=require("./routes/authRoutes");
const ownerRoutes=require("./routes/ownerRoutes");
const userRoutes=require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");


const app=express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/api/auth",authRoutes);
app.use("/api/owner",ownerRoutes);
app.use("/api/user",userRoutes);
app.use("/api/admin", adminRoutes);


app.listen(5000,()=>console.log("Server running on 5000"));
