import mongoose from 'mongoose'

const eventSectionSchema = new mongoose.Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ['about', 'schedule', 'speakers', 'sponsors', 'venue', 'faq', 'contact']
    },
    content: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    order: {
        type: Number,
        default: 0
    },
    isVisible: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

eventSectionSchema.index({ eventId: 1, order: 1 });

const EventSection = mongoose.model("EventSection", eventSectionSchema);

export default EventSection;