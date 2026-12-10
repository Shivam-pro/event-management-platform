import mongoose from 'mongoose'

const formFieldSchema = new mongoose.Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },
    label: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ['text', 'email', 'phone', 'number', 'textarea', 'dropdown', 'radio', 'checkbox', 'date']
    },
    required: {
        type: Boolean,
        default: false
    },
    options: {
        type: [String]
    },
    order: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

formFieldSchema.index({ eventId: 1, order: 1 });

const FormField = mongoose.model("FormField", formFieldSchema);

export default FormField;