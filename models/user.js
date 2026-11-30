// User model: everyone who has logged in with Google or GitHub.
// Same pattern as the Device model.
let mongoose = require('mongoose');

let userModel = mongoose.Schema({
    oauthId: String,      // the user's id from Google or GitHub
    provider: String,     // "google" or "github"
    displayName: String   // the name shown in the navbar
},
{
    collection: "users"
});

module.exports = mongoose.model('User', userModel);