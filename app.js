/* eslint-disable */
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const session = require("express-session");
const mysql = require('mysql2');
const flash = require('connect-flash');

const app = express();

app.use(cookieParser());
app.use(flash());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'survival'
});

app.use(session({
    resave: false,
    saveUninitialized: true,
    secret: process.env.SESSION_SECRET || 'change-me-for-local-development',
    cookie: { secure: process.env.NODE_ENV === 'production', httpOnly: true, sameSite: 'lax' }
}));

app.use(function (req, res, next) {
    req.pool = db;
    console.log("Successfully connected to the database 1");
    next();
});

app.use(function (req, res, next) {
    console.log("The current user is1: " + req.session.username);
    next();
});

function requireSession(req, res, next) {
    if (req.session && req.session.username) {
        next();
    } else {
        res.redirect('/Users/userLogin.html');
    }
}

app.use(function (req, res, next) {
    console.log("Identity is: " + req.session.userIdentity);
    next();
});

app.get('/protected/manager/*', requireSession, function (req, res) {
    let url = req.originalUrl;
    res.sendFile(path.join(__dirname, url));
});

app.get('/protected/Admin/*', requireSession, function (req, res) {
    let url = req.originalUrl;
    res.sendFile(path.join(__dirname, url));
});

app.get('/protected/user/*', requireSession, function (req, res) {
    let url = req.originalUrl;
    res.sendFile(path.join(__dirname, url));
});

// app.post('/protected/manager/*', requireSession, function (req, res) {
//     let url = req.originalUrl;
//     res.sendFile(path.join(__dirname, url));
// });

// app.post('/protected/Admin/*', requireSession, function (req, res) {
//     let url = req.originalUrl;
//     res.sendFile(path.join(__dirname, url));
// });

// app.post('/protected/user/*', requireSession, function (req, res) {
//     let url = req.originalUrl;
//     res.sendFile(path.join(__dirname, url));
// });



app.use('/', indexRouter);
app.use('/users', usersRouter);

module.exports = app;
