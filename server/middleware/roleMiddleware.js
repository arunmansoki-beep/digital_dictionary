// server/middleware/roleMiddleware.js

const checkRole = (role) => {
    return (req, res, next) => {
        if (req.session.user.role !== role) {
            return res.status(403).json({
                success: false,
                message: 'Forbidden'
            });
        }
        next();
    };
};

module.exports = checkRole;