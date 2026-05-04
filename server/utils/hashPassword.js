const bcrypt = require("bcrypt");

const generateHash = async () => {
  const password = "admin123"; // 🔥 change this as needed

  const hash = await bcrypt.hash(password, 10);

  console.log("\n🔐 Original Password:", password);
  console.log("✅ Hashed Password:\n", hash);
};

generateHash();
