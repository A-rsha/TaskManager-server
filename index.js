const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
require('dotenv').config();

const authRoutes = require("./routes/authRoutes")
const taskRoutes=require("./routes/taskRoutes")
const app=express();
app.use(express.json())

app.use(cors({
  origin: "https://vercel.com/a-rshas-projects/task-manager-client-p5es",
  credentials: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/tasks",taskRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

  const PORT = process.env.PORT || 3002;

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})