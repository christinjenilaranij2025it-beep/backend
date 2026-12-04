const { rateLimit } = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 2 * 1000, // 2 seconds
    limit: 3, // Maximum 3 requests per 2 seconds
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56,
});

module.exports = limiter;