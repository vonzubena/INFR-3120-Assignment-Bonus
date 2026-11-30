// Login settings for Google and GitHub (a config file, like db.js).
// The real keys live in .env locally and in Render's Environment settings online.
module.exports = {
  "Google": {
    "ClientID": process.env.GOOGLE_CLIENT_ID,
    "ClientSecret": process.env.GOOGLE_CLIENT_SECRET,
    "CallbackURL": process.env.GOOGLE_CALLBACK_URL
  },
  "GitHub": {
    "ClientID": process.env.GITHUB_CLIENT_ID,
    "ClientSecret": process.env.GITHUB_CLIENT_SECRET,
    "CallbackURL": process.env.GITHUB_CALLBACK_URL
  }
};