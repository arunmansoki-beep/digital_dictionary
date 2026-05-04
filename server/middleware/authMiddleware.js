// server/middleware/authMiddleware.js

// 🔐 CHECK LOGIN (SESSION AUTH)
const requireAuth = (req, res, next) => {
  if (!req.session?.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized - Please login",
    });
  }
  next();
};

// 🛡️ ROLE-BASED ACCESS CONTROL
const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.session?.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - Please login",
      });
    }

    const userRole = req.session.user.role;

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden - Access denied",
      });
    }

    next();
  };
};

module.exports = {
  requireAuth,
  requireRole,
};
