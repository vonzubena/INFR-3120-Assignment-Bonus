let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

// Routers: each one handles a group of pages
let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let devicesRouter = require('../routes/device');

let app = express();

// Connect to MongoDB 
const mongoose = require('mongoose');
let DB = require('./db');
mongoose.connect(DB.URI);
let mongoDB = mongoose.connection;
mongoDB.on('error', console.error.bind(console, 'Connection Error'));
mongoDB.once('open', () => {
  console.log('Connected to MongoDB');
});

// View engine setup (views folder is one level up from config)
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// Serve our own files (CSS, JS, images) and the libraries in node_modules
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../node_modules')));

// ----- Login with Google and GitHub -----
// EXTRA CODE: Passport, its Google and GitHub strategies, and express-session.
// Sources: Passport (https://www.passportjs.org), passport-google-oauth20, passport-github2
// and express-session (https://www.npmjs.com)
let session = require('express-session');
let passport = require('passport');
let GoogleStrategy = require('passport-google-oauth20').Strategy;
let GitHubStrategy = require('passport-github2').Strategy;
let User = require('../models/user');
let Auth = require('./auth');

// Keep users logged in from page to page with a session cookie
app.use(session({
  secret: DB.Secret,
  saveUninitialized: false,
  resave: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Find the user who just logged in, or create them the first time.
// Uses find() and save(), the same as the device routes.
async function findOrCreateUser(provider, profile) {
  const result = await User.find({ oauthId: profile.id, provider: provider });
  if (result.length > 0) {
    return result[0];
  }
  let newUser = new User({
    oauthId: profile.id,
    provider: provider,
    displayName: profile.displayName || profile.username
  });
  await newUser.save();
  return newUser;
}

// Google login
passport.use(new GoogleStrategy({
  clientID: Auth.Google.ClientID,
  clientSecret: Auth.Google.ClientSecret,
  callbackURL: Auth.Google.CallbackURL
}, async function(accessToken, refreshToken, profile, done) {
  try {
    const user = await findOrCreateUser('google', profile);
    done(null, user);
  }
  catch (err) {
    done(err);
  }
}));

// GitHub login
passport.use(new GitHubStrategy({
  clientID: Auth.GitHub.ClientID,
  clientSecret: Auth.GitHub.ClientSecret,
  callbackURL: Auth.GitHub.CallbackURL
}, async function(accessToken, refreshToken, profile, done) {
  try {
    const user = await findOrCreateUser('github', profile);
    done(null, user);
  }
  catch (err) {
    done(err);
  }
}));

// Remember who is logged in: save only the user's id in the session...
passport.serializeUser(function(user, done) {
  done(null, user.id);
});

// ...and look the user up again on each page
passport.deserializeUser(async function(id, done) {
  try {
    const result = await User.find({ _id: id });
    done(null, result[0]);
  }
  catch (err) {
    done(err);
  }
});

// Share the logged-in user with every page (null when nobody is logged in)
app.use(function(req, res, next) {
  res.locals.user = req.user || null;
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/devices', devicesRouter);

// Page not found: pass a 404 to the error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Error handler: show the error page
app.use(function(err, req, res, next) {
  // Only show error details while developing
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;