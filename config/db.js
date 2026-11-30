// Database settings (same idea as class).
// The real values live in .env, so they never go to GitHub.
module.exports = {
  "URI": process.env.MONGO_URI,
  // Secret used to sign the login session cookie
  "Secret": process.env.SESSION_SECRET
};