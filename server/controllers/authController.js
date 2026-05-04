// server/controllers/authController.js

const authService = require("../services/authService");

// Login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await authService.loginUser(username, password);

    // Save session
    req.session.user = user;

    res.json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

// Logout
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.json({
        success: false,
        message: "Logout failed",
      });
    }

    res.clearCookie("connect.sid"); // 🔥 important

    res.json({
      success: true,
      message: "Logout successful",
    });
  });
};

//Register new verifier
const register = async (req, res, next) => {
  try {
    const { username, password, role } = req.body;

    const result = await authService.registerUser(username, password, role);

    res.json({
      success: true,
      message: result.message,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  login,
  logout,
  register,
};
