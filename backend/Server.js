// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();
// const app = express();
// app.use(cors());
// app.use(express.json());
// // MongoDB Connection
// mongoose.connect(process.env.MONGO_URI)
//     .then(() => {
//         console.log("MongoDB Connected Successfully");
//     })
//     .catch((error) => {
//         console.log("MongoDB Connection Failed:", error.message);
//     });
// // Backend API
// app.get("/", (req, res) => {
//     res.send("Backend Connected Successfully");
// });
// // Server
// const PORT = process.env.PORT || 5000; 
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

const express=require("express");
const cors =require("cors");
require ("dotenv").config();
const connectDB =require("./Config/db");
const app=express();
app.use(cors());
app.use(express.json());

//Student Routes

app.use("/api/students",require("./routes/studentsRoutes"));

//Home Route
app.get("/",(req,res)=>{
    res.send("Student CRUD Backend Running");

});

//start Server after DB connection
const startServer=async()=>{
    await connectDB();
     
    app.listen(process.env.PORT||5000,()=>
{
    console.log("Server running on port 5000");
});
};
startServer();
 