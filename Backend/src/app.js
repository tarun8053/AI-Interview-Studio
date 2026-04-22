const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const app = express();

app.use(express.json()) // request body m data allowed
app.use(cookieParser()) // to parse the cookie from the request
app.use(cors({
    origin: 'http://localhost:5173', // frontend URL
    credentials: true, // allow cookies to be sent
}))
/* require all routes*/
const authRouter = require('./routes/authRouter');
const interviewRouter = require('./routes/interview.routes');

/* use all routes */
app.use('/api/auth', authRouter);
app.use('/api/interview', interviewRouter);

module.exports = app;