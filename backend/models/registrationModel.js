import mongoose from 'mongoose'

const registrationSchema = new mongoose.Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },
    ticketCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TicketCategory",
        required: true
    },
    registrationCode: {
        type: String,
        required: true,
        unique: true
    },
    attendeeEmail: {
        type: String,
        required: true,
        lowercase: true
    },
    answers: {
        type: Map,
        of: mongoose.Schema.Types.Mixed
    }
}, { timestamps: true });

registrationSchema.index({ eventId: 1, attendeeEmail: 1 }, { unique: true });

const Registration = mongoose.model("Registration", registrationSchema);

export default Registration;