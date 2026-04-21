import { Router } from "express"
import multer from "multer"
import upload from "../middlewares/multer.js"
import { createTask, updateTask } from "../controllers/task.controller.js"
import isLoggedin from "../middlewares/isLoggedin.js"
import { getTasks } from "../controllers/user.controller.js"

const taskRouter = Router()

taskRouter.post("/create-task", isLoggedin, upload.array("images", 5), createTask)
taskRouter.put("/update-task/:taskId", isLoggedin, updateTask)
taskRouter.get("/get-all-tasks", isLoggedin, getTasks)

export default taskRouter