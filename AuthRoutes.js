import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const router = express.Router();
const JWT_Secret = "mysecret";

router.post("/register", async(req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const existing = await User.findOne({ email });
        if (existing) return res.json({ msg: "already exist" });
        const hashed = await bcrypt.hash(password, 10);
        await User.create({ name, email, password: hashed, role });
        res.json({ msg: "success" });
    } catch (err) {
        res.json({ msg: "err" });
    }
});
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.json({ msg: "not found" });
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.json({ msg: "Invalid credentials" });

        const token = jwt.sign({ id: user._id, role: user.role }, JWT_Secret, { expiresIn: "1h" });
        res.json({ msg: "success", token, role: user.role });
    } catch (err) {
        res.json({ msg: "err" });
    }
});
export default router;

