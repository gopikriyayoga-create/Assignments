const express = require("express");
const app = express();
const taskRoutes = require("./routes/task.routes");

app.use(express.json());
app.use("/tasks", taskRoutes);

app.listen(8080, ()=>{
    console.log("server running successfully");
    
})