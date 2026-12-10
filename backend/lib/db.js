import mongoose from "mongoose";

export const connectToDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGOOSE_URI).then(()=>{
            console.log("DB Connected");
        });
    } catch (error) {
        console.log("Error in DB Connection: ", error.message)
    }
}