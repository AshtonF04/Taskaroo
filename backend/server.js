// dotenv library for reading environment variables
require('dotenv').config()

// Require packages
const express = require('express')
const mongoose = require('mongoose')
const cors = require("cors")

//Require Routes
const usersRouter = require('./routes/users')

// Create express app
const app = express()

// Setup middlewares
app.use(cors())
app.use(express.json())

// Connect Routes
app.use('/users', usersRouter)

// Connect to MongoDB Database
mongoose.connect(process.env.MONGO_URI, {})
    .then(() => {
        console.log("Database Connected.")

        // Start up server
        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`)
        })
    })
    .catch(err => console.error('MongoDB connection error:', err))
