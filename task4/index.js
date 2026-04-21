import express from "express"
import dotenv from "dotenv"
import connectDB from "./utils/connectDB.js"
import userRouter from "./routes/user.route.js"
dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000

connectDB();

app.use(express.json())

app.use("/api/v1/users", userRouter)

app.get("/health", () => {
    res.status(201).json({
        message: "🍁 Server is Healthy"
    })
})

app.listen(PORT, () => {
    console.log("✌️ Server Started");
})