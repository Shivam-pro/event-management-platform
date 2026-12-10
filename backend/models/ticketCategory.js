import mongoose from 'mongoose'

const ticketCategorySchema = new mongoose.Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 0
    },
    soldCount: {
        type: Number,
        default: 0,
        min: 0
    }
}, { timestamps: true });

const TicketCategory = mongoose.model("TicketCategory", ticketCategorySchema);

export default TicketCategory;