import mongoose from 'mongoose'

const eventSchema = new mongoose.Schema({
    orgId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Org",
        required: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    description: {
        type: String
    },
    category: {
        type: String
    },
    date: {
        type: Date
    },
    startTime: {
        type: String
    },
    endTime: {
        type: String
    },
    location: {
        type: String
    },
    mode: {
        type: String,
        enum: ['online', 'offline'],
        default: 'offline'
    },
    organizerName: {
        type: String
    },
    contactEmail: {
        type: String
    },
    contactPhone: {
        type: String
    },
    banner: {
        type: String
    },
    status: {
        type: String,
        enum: ['draft', 'published', 'closed'],
        default: 'draft'
    },
    maxRegistrations: {
        type: Number,
        min: 1
    },
    registrationCount: {
        type: Number,
        default: 0,
        min: 0
    },
    regStart: {
        type: Date
    },
    regEnd: {
        type: Date
    }
}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);

export default Event;