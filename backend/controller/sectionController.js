import Event from "../models/eventModel.js"
import EventSection from "../models/eventSectionModel.js";

export const getSections = async(req, res)=>{
    try {
        const event = await Event.findOne({_id: req.params.eventId, orgId: req.org._id});
        if(!event){
            return res.json({success: false, message: "Event not found"});
        }
        const section = await EventSection.find({eventId: event._id});
        res.json({success: true, event, section});
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

export const saveSections = async (req, res) => {
    try {
        const event = await  Event.findOne({_id: req.params.eventId, orgId: req.org._id});;
        if(!event){
            return res.json({success: false, message: "Event not found"});
        }
        const { sections } = req.body;
        await EventSection.bulkWrite(sections.map((s, order) => ({
            updateOne: {
                filter: { eventId: event._id, type: s.type },
                update: { $set: { content: s.content || {}, isVisible: Boolean(s.isVisible), order } },
                upsert: true
            }
        })));
        res.json({ success: true, message: "Landing page saved" });
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
};
