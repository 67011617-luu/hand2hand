import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import authRoutes from "./routes/auth.js"
import profileRoutes from "./routes/profile.js"


const app = express()

app.use(express.json())

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use("/api/auth", authRoutes)
app.use("/api/profile",profileRoutes)


mongoose
   .connect("mongodb+srv://67011617_db_user:iBGe6Tf6D9FcZYER@cluster0.ad2mgjt.mongodb.net/?appName=Cluster0")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

app.listen(5000, () => {
    console.log("Server running on Localhost:5000")
})



