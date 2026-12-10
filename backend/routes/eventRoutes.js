import express from "express"
import { createEvent, getEventBySlug, getEvents } from "../controller/eventController.js";
import authmiddleware from "../middleware/authUser.js";

const eventRouter = express.Router();

eventRouter.get("/getevent",authmiddleware, getEvents);
eventRouter.post("/createevent",authmiddleware, createEvent);
eventRouter.get("/:slug",authmiddleware, getEventBySlug);

export default eventRouter;