// Import Packages
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

// Require user model
const User = require('../models/user.model')

// Function to login user given request
const loginUser = async (req, res) => {
    const { username, password } = req.body
    try {
        // Check if user exists
        let user = await User.findOne({ username })
        if (!user) return res.status(400).json({ message: "User not found!" })

        // Check password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ message: "Invalid password" })

        // Verify complete login
        return res.status(200).json({ user })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

// Function to register a new user given request
const registerUser = async (req, res) => {
    const { username, password } = req.body
    try{
        // Check if user exists
        let user = await User.findOne({ username })
        if (user) return res.status(400).json({ message: "User with that username already exists!" })
        
        // Encrypt user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // Create new user
        user = new User({ username, password: hashedPassword })
        await user.save()

        res.status(201).json(user)
    } catch (err){
        res.status(500).json({ error: err.message })
    }
}

module.exports = { loginUser, registerUser }