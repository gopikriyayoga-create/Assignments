const express = require("express");
const router = express.Router();

const {getAllTask,createTask,deleteTask,updateTask} = require("../controller/controllertask");

router.get("/", getAllTask);
router.post("/create-task", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;