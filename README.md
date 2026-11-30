# Homelab Inventory (with Google and GitHub Login)

INFR3120 Assignment 4: Authentication with Google and GitHub

Homelab Inventory keeps track of the hardware in a home lab: servers, switches, storage, Raspberry Pis and more. This version extends Assignment 3 with login. Anyone can view the inventory, but only users who log in with **Google** or **GitHub** can add, edit or delete devices.

**Live site:** https://homelab-inventory-auth.onrender.com

## Features

- Splash (home) page, shared header (navbar) and footer
- Public inventory page listing every device (anyone can view)
- Login with a Google account or a GitHub account
- Add, edit and delete devices, only when logged in
- "Are you sure?" message before a device is deleted
- Logout, with your name shown in the navbar while logged in
- All passwords and keys kept in `.env`, which `.gitignore` keeps off GitHub
- Web app hosted on Render, database on MongoDB Atlas (both in the cloud)

## How to run it

1. Run `npm install`
2. Create a `.env` file in the main folder:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/HomelabInventoryAuth
   SESSION_SECRET=<any long random text>
   GOOGLE_CLIENT_ID=<from Google Cloud Console>
   GOOGLE_CLIENT_SECRET=<from Google Cloud Console>
   GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback
   GITHUB_CLIENT_ID=<from your GitHub OAuth App>
   GITHUB_CLIENT_SECRET=<from your GitHub OAuth App>
   GITHUB_CALLBACK_URL=http://localhost:3000/auth/github/callback
   ```
3. Run `npm start` and open http://localhost:3000

On Render, the same keys are set under **Environment**, with the callback URLs using the Render address instead of localhost.

## Folder structure

```
HomelabInventoryAuth/
├── config/
│   ├── app.js              Express setup, database connection, Passport login setup, routes
│   ├── auth.js             Google and GitHub login settings (read from .env)
│   └── db.js               database connection string and session secret (read from .env)
├── models/
│   ├── device.js           what a device looks like in MongoDB
│   └── user.js             users who have logged in with Google or GitHub
├── routes/
│   ├── index.js            home page, login page, Google/GitHub login, logout
│   ├── users.js            created by express-generator
│   └── device.js           inventory pages: list (public), add, edit, delete (login required)
├── views/
│   ├── auth/
│   │   └── login.ejs       login page with Google and GitHub buttons
│   ├── partials/
│   │   ├── header.ejs      top of every page: title, Bootstrap, Font Awesome, our CSS
│   │   ├── main_nav.ejs    navbar: Login when logged out, Add Device and Logout when logged in
│   │   └── footer.ejs      footer on every page, loads the delete confirmation script
│   ├── Devices/
│   │   ├── list.ejs        inventory table; Edit and Delete only when logged in (Read)
│   │   ├── add.ejs         Add Device form (Create)
│   │   └── edit.ejs        Edit Device form (Update)
│   ├── index.ejs           splash page
│   └── error.ejs           error page
├── public/
│   ├── Content/app.css     our own CSS (cyberpunk theme)
│   └── Script/app.js       delete confirmation
├── server.js               starts the server
├── .gitignore              keeps node_modules and .env off GitHub
├── package.json
└── package-lock.json
```

## Styling

- **Bootstrap** (https://getbootstrap.com): layout, table, forms, buttons and dark mode (`data-bs-theme="dark"`)
- **Font Awesome Free** (https://fontawesome.com): icons, including the Google and GitHub logos
- **Our own CSS** (`public/Content/app.css`): the cyberpunk colour scheme (yellow, cyan, red, black and dark grey), the splash page banner, the title underline and the form width

## Code sources

This project follows the INFR3120 course material: the class WebProject, the class login page, the MEAN Stack and MongoDB slides, the Chapter 8 and 9 JavaScript slides and the Week 3 examples. Code from outside the course is marked `EXTRA CODE` in the comments:

| EXTRA CODE | File | Source |
|---|---|---|
| `require('dotenv').config()` to load `.env` | `server.js` | dotenv, https://www.npmjs.com/package/dotenv |
| `Device.deleteOne()` (newer name for the slides' `remove()`) | `routes/device.js` | Mongoose, https://mongoosejs.com |
| Passport setup: `express-session`, `passport.initialize/session`, Google and GitHub strategies, `serializeUser` / `deserializeUser` | `config/app.js` | Passport, https://www.passportjs.org; passport-google-oauth20 and passport-github2, https://www.npmjs.com |
| `passport.authenticate` and `req.logout` in the login routes | `routes/index.js` | Passport, https://www.passportjs.org |
| `req.isAuthenticated()` to lock Add, Edit and Delete | `routes/device.js` | Passport, https://www.passportjs.org |