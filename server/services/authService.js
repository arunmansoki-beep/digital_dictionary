// server/services/authService.js

const bcrypt = require("bcrypt");
const User = require("../models/User");

const loginUser = async (username, password) => {
  // 1. Check user exists
  const user = await User.findByUsername(username);

  if (!user) {
    throw new Error("Invalid username or password");
  }

  // 2. Compare password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid username or password");
  }

  // 3. Return user data (without password)
  return {
    id: user.id,
    role: user.role,
    username: user.username,
  };
};

const registerUser = async (username, password, role) => {
  if (!username || !password || !role) {
    throw new Error("All fields required");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.createUser({
    username,
    password: hashedPassword,
    role,
  });

  return { message: "User created successfully" };
};

module.exports = {
  loginUser,
  registerUser,
};
