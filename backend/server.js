require("dotenv").config();

const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");


connectDB();


const app = express();


app.use(cors());

app.use(express.json());


app.use("/api/auth", authRoutes);

app.use("/api/students", studentRoutes);



app.get("/", (req, res) => {

  res.send("Student Portal API is Running...");

});



const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {

  console.log(`🚀 Server is running on port ${PORT}`);

});