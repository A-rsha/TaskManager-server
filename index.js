const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
require('dotenv').config();

const authRoutes = require("./routes/authRoutes")
const taskRoutes=require("./routes/taskRoutes")
const app=express();
app.use(express.json())
app.use(cors())

app.use("/api/auth", authRoutes);
app.use("/api/tasks",taskRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.listen(3002,()=>{
    console.log("server is running on port 3002")
})