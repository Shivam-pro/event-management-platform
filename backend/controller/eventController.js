import Event from "../models/eventModel.js"
import cloudinary from "../lib/cloudinary.js";
import EventSection from "../models/eventSectionModel.js";

export const getAllEvents = async (req, res) => {
    try {
        const allEvents = await Event.find();
        res.json({ success: true, allEvents });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

export const getEvent = async (req, res) => {
    const { eventId } = req.params;
    try {
        const event = await Event.findById(eventId);
        res.json({ success: true, event });
    } catch (error) {
        res.json({ success: false, message: "Event not found" });
    }
}

export const getEvents = async (req, res) => {
    const orgId = req.org._id;
    try {
        const events = await Event.find({ orgId });
        res.json({ success: true, events });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}

export const createEvent = async (req, res) => {
    try {
        const orgId = req.org._id;

        const {
            name,
            description,
            category,
            date,
            startTime,
            endTime,
            location,
            mode,
            organizerName,
            contactEmail,
            contactPhone,
            banner,
            status,
            maxRegistrations,
            regStart,
            regEnd
        } = req.body;

        if (!name || !date || !location) {
            return res.json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        let slug = name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-");

        const existingEvent = await Event.findOne({ slug });

        if (existingEvent) {
            slug = `${slug}-${Date.now()}`;
        }

        let bannerUrl = "";

        // Upload Banner
        if (banner) {
            const bannerUpload = await cloudinary.uploader.upload(
                banner,
                {
                    folder: "event-management/banners"
                }
            );

            bannerUrl = bannerUpload.secure_url;
        }

        const event = await Event.create({
            orgId,
            name,
            slug,
            description,
            category,
            date,
            startTime,
            endTime,
            location,
            mode,
            organizerName,
            contactEmail,
            contactPhone,
            banner: bannerUrl,
            status,
            maxRegistrations,
            regStart,
            regEnd
        });

        const time = [startTime, endTime].filter(Boolean).join(" - ");

        const defaultSections = [
            { type: "about", order: 1, content: { text: description || "" }, isVisible: Boolean(description) },
            { type: "schedule", order: 2, content: { items: time ? [{ time, title: name }] : [] }, isVisible: Boolean(time) },
            { type: "venue", order: 3, content: { text: location }, isVisible: Boolean(location) },
            { type: "contact", order: 4, content: { text: contactEmail }, isVisible: Boolean(contactEmail) },
            { type: 'speakers', isVisible: false, content: { items: [{ name: "", role: '' }] }, order: 5 },
            { type: 'sponsors', isVisible: false, content: { items: [{ name: organizerName, website: '' }] }, order: 6 },
            { type: 'faq', isVisible: false, content: { items: [{ question: '', answer: '' }] }, order: 7 },
        ];

        try {
            await EventSection.insertMany(
                defaultSections.map((section) => ({ ...section, eventId: event._id }))
            );
        } catch (error) {
            // The event already exists, so don't report the whole request as failed
            console.error("Default sections not created:", error.message);
        }

        return res.json({
            success: true,
            message: "Event created successfully",
            event
        });

    } catch (error) {

        console.error(error);

        return res.json({
            success: false,
            message: error.message
        });

    }
};

export const publishEvent = async (req, res) => {
    try {
        const event = await Event.findOne({ _id: req.params.eventId, orgId: req.org._id });
        if (!event) {
            return res.json({ success: false, message: "Event not found" });
        }
        const {name, date, location, banner} = req.body.data;
        const update = {name, date, location, status: "published"};
        if(banner?.startsWith("data:")){
            const upload = await cloudinary.uploader.upload((banner,{folder: "event-management/banners" }));
            update.banner = upload.secure_url;
        }
        await Event.findOneAndUpdate(event._id, update, {new: true})
        res.json({ success: true, message: "Event published successfully", event });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export const getEventBySlug = async (req, res) => {
    try {
        const event = await Event.findOne({
            slug: req.params.slug, status: "published"
        });
        if (!event) {
            return res.json({
                success: false,
                message: "Event not found"
            });
        }
        const sections = await EventSection.find({ eventId: event._id, isVisible: true }).sort({ order: 1 });
        res.json({
            success: true,
            event,
            sections
        });
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        });
    }
};