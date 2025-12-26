const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const { createTask, getTasks, updateTask, deleteTask, getTaskById } = require("../controllers/task.controller");

router.use(auth);

router.post("/", createTask);
router.get("/", getTasks);
router.get("/:id", getTaskById);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
