import Event from "../models/eventModel.js"
import cloudinary from "../lib/cloudinary.js";

export const getEvents = async (req, res) => {
    const orgId = req.org._id;
    try {
        const events = await Event.find({ orgId });
        res.json({ success: true, events });
    } catch (error) {
        console.log(error.message);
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


export const getEventBySlug = async (req, res) => {
    try {

        const event = await Event.findOne({
            slug: req.params.slug
        });

        if (!event) {
            return res.json({
                success: false,
                message: "Event not found"
            });
        }

        res.json({
            success: true,
            event
        });

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        });
    }
};