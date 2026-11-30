let express = require('express');
let router = express.Router();

// EXTRA CODE: Passport handles the Google and GitHub logins.
// Source: Passport (https://www.passportjs.org)
let passport = require('passport');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Home' });
});

/* GET home page (same page at /home) */
router.get('/home', function(req, res, next) {
  res.render('index', { title: 'Home' });
});

/* Login page (same layout as the class login page) */
router.get('/login', function(req, res, next) {
  res.render('auth/login', { title: 'Login', message: '' });
});

/* Google login: send the user to Google to sign in */
// EXTRA CODE: passport.authenticate starts the login and handles Google's reply
router.get('/auth/google', passport.authenticate('google', { scope: ['profile'] }));

/* Google sends the user back here after they sign in */
router.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  function(req, res) {
    res.redirect('/devices');
  });

/* GitHub login: send the user to GitHub to sign in */
// EXTRA CODE: same as Google, using the GitHub strategy
router.get('/auth/github', passport.authenticate('github', { scope: ['read:user'] }));

/* GitHub sends the user back here after they sign in */
router.get('/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login' }),
  function(req, res) {
    res.redirect('/devices');
  });

/* Logout */
router.get('/logout', function(req, res, next) {
  // EXTRA CODE: req.logout ends the login session (Passport)
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

module.exports = router;