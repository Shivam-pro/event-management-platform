import express from "express";
import cors from "cors"
import "dotenv/config";
import { connectToDB } from "./lib/db.js";
import orgRouter from "./routes/orgRoutes.js";
import eventRouter from "./routes/eventRoutes.js";

const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(cors())

await connectToDB();

app.get("/", (req, res)=>{
    res.send("server is running");
})

app.use('/api/users', orgRouter);
app.use('/api/events', eventRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log("server is running on port: http://localhost:5000");
})