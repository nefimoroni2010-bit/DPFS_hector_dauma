const db = require('../database/models');

async function userLoggedMiddleware(req, res, next) {
    res.locals.isLogged = false;

    try {
        const emailInCookie = req.cookies.userEmail;
        if (emailInCookie && !req.session.userLogged) {
            const userFromCookie = await db.User.findOne({
                where: { email: emailInCookie },
                include: [{ association: 'category' }]
            });

            if (userFromCookie) {
                const plainUser = userFromCookie.get({ plain: true });
                delete plainUser.password;
                req.session.userLogged = plainUser;
            }
        }

        if (req.session.userLogged) {
            res.locals.isLogged = true;
            res.locals.userLogged = req.session.userLogged;
        }
    } catch (error) {
        console.error('Error en userLoggedMiddleware:', error);
    }

    next();
}

module.exports = userLoggedMiddleware;

