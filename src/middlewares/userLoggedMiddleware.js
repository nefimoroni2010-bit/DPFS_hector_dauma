const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, '../data/users.json');

function userLoggedMiddleware(req, res, next) {
    res.locals.isLogged = false;

    const emailInCookie = req.cookies.userEmail;
    if (emailInCookie && !req.session.userLogged) {
        const users = JSON.parse(fs.readFileSync(usersFilePath, 'utf-8'));
        const userFromCookie = users.find(u => u.email === emailInCookie);

        if (userFromCookie) {
            delete userFromCookie.password;
            req.session.userLogged = userFromCookie;
        }
    }

    if (req.session.userLogged) {
        res.locals.isLogged = true;
        res.locals.userLogged = req.session.userLogged;
    }

    next();
}

module.exports = userLoggedMiddleware;
