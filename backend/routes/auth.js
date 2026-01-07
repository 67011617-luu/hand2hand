import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();


router.post("/register", async (req,res) => {
    try {
        const {name, email, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing)
            return res.status(400).json({message: "Email Already Exists"})

        const hashed = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password: hashed
        })

        res.status(201).json({message: "User created"});
    } catch (error) {
        res.status(500).json({message: error.message})
    }
});


router.post("/login",async(req,res) => {
    try {
        const { email,password } = req.body;

        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "User not found "});
        
        const match = await bcrypt.compare(password, user.password);
        if (!match)
            return res.status(400).json({ message: "Wrong password" })
        
        const token = jwt.sign(
            {id: user._id },
            "secretkey",
            {expiresIn: "7d" }
        );

        res.json({ token });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

export default router