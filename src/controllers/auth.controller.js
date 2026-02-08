const User = require("../models/user.model")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    const existinguser = await User.findOne({ email });
    if (existinguser) {
        return res.status(400).json({ message: "User already exists" })
    }
    const hashpassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashpassword
    })
    res.status(201).json({ message: "User registered successfully." })
}

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "Invalid credentials" })
    }
    const ismatch = await bcrypt.compare(password, user.password);
    if (!ismatch) {
        return res.status(400).json({ message: "Invalid credentials" })
    }
    const token = jwt.sign(
        {
            id: user.id,          // Prisma UUID
            email: user.email
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
console.log("TOKEN SENT TO CLIENT =", token);
    res.json({ token })
}