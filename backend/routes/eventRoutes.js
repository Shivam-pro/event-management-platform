import express from "express"
import { createEvent, getAllEvents, getEvent, getEventBySlug, getEvents, publishEvent } from "../controller/eventController.js";
import authmiddleware from "../middleware/authUser.js";
import { getSections, saveSections } from "../controller/sectionController.js";

const eventRouter = express.Router();

eventRouter.get("/getevents",authmiddleware, getEvents);
eventRouter.get("/getevent/:eventId",authmiddleware, getEvent);
eventRouter.get("/getallevents", getAllEvents);
eventRouter.post("/createevent",authmiddleware, createEvent);
eventRouter.get("/public/:slug", getEventBySlug);
eventRouter.get("/:eventId/sections", authmiddleware, getSections);
eventRouter.put("/saveSection/:eventId", authmiddleware, saveSections);
eventRouter.put("/publishevent/:eventId", authmiddleware, publishEvent);

export default eventRouter;