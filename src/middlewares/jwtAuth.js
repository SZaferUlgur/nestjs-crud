const jwt = require('jsonwebtoken');

function jwtAuth(req, res, next) {
    const token = req.headers.token;
    if (!token) {
        return res.status(401).json({ message: 'Erişim Reddedildi' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Geçersiz Token' });
    }
}

module.exports = jwtAuth;