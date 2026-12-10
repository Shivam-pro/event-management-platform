import jwt from "jsonwebtoken";
import Org from "../models/orgModel.js";

const authmiddleware = async(req, res, next)=>{
    try {
        const token = req.headers.token;
        const token_decoded = jwt.verify(token, process.env.JWT_SECRET);
        const org = await Org.findById(token_decoded.userId).select("-password");
        if(!org){
            return res.json({success: false, message: "User not found"});
        }
        req.org = org;
        next()
    } catch (error) {
        return res.json({success: false, message: "Error: In Authentication"});
    }
}

export default authmiddleware;