function adminMiddleware(req, res, next) {
    if (req.session.userLogged && req.session.userLogged.category_id === 1) {
        return next();
    }
    return res.redirect('/products');
}

module.exports = adminMiddleware;
