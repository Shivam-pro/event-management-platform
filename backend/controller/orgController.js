import Org from "../models/orgModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cloudinary from '../lib/cloudinary.js'

export const registerUser = async (req, res) => {
    const { orgname, email, password, phone, logo, description} = req.body;

    try {
        const org = await Org.findOne({ email });

        if (org) {
            return res.json({
                success: false,
                message: "Organisation Already Exists",
            });
        }

        let logoUrl = "";

        if (logo) {
            const uploadResponse = await cloudinary.uploader.upload(
                logo,
                {
                    folder: "event-platform/logos",
                }
            );
            logoUrl = uploadResponse.secure_url;
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const newOrg = await Org.create({
            orgname,
            email,
            password: hashPassword,
            phone,
            logo: logoUrl,
            description,
        });

        const token = generateToken(newOrg._id);

        res.json({
            success: true,
            message: "Account created successfully",
            org: newOrg,
            token,
        });
    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: error.message,
        });
    }
};

const generateToken = (userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET);
    return token;
}

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const org = await Org.findOne({ email });
        if (!org) {
            return res.json({ success: false, message: "User does not exist" });
        }
        const isCorrectPassword = await bcrypt.compare(password, org.password);
        if (!isCorrectPassword) {
            res.json({ success: false, message: "Invalid password" });
        }
        const token = generateToken(org._id);
        res.json({ success: true, message: "Login Successfully", org, token });
    } catch (error) {
        res.json({ success: false, message: "Error in login" });
    }
}

export const checkAuth = (req, res) => {
    res.json({ success: true, org: req.org });
}