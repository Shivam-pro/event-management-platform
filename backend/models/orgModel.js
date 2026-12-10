import mongoose from 'mongoose'

const orgSchema = new mongoose.Schema({
    orgname : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    logo: {
        type: String,
    },
    description: {
        type: String
    }
})

const Org = mongoose.model("Org", orgSchema);

export default Org;