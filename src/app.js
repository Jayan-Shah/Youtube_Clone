import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()

// Middleware used here
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))


// Middleware to parse JSON and urlencoded data with proper limits
// Before we used body parser but now express has built-in support for parsing JSON and urlencoded data
app.use(express.json({ limit: '16kb' }))
// In url there are some characters that are not allowed in url so we need to encode them and then send them to the server. So we use urlencoded middleware to parse the urlencoded data.
// The extended option allows us to choose between parsing the URL-encoded data with the querystring library (when false) or the qs library (when true). 
app.use(express.urlencoded({ extended: true, limit: '16kb' }))
app.use(express.static('public'))

// Middleware to parse cookies from browser
app.use(cookieParser())


export {app}