const rateLimit = require('express-rate-limit');


const authLimiter = rateLimit({
    windows: 15 * 60 * 1000, // 15 minutes
    limit: 5,
    standardHeaders: "draft-8", // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: 'Too many requests from this IP, please try again after 15 minutes'
})

module.exports = {authLimiter};