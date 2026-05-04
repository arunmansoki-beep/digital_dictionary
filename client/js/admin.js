import apiRequest from "./api.js";

const BASE_URL = "http://localhost:3000";

// 🌐 CREATE LANGUAGE
export const createLanguage = async (name) => {
  return await apiRequest("/admin/languages", "POST", { name });
};

// 🆕 LOAD LANGUAGES INTO DROPDOWN
export const loadLanguagesDropdown = async () => {
  try {
    const res = await apiRequest("/learner/languages");

    const select = document.getElementById("languageSelect");
    if (!select) return;

    select.innerHTML = `<option value="">Select Language</option>`;

    res.data.forEach((lang) => {
      const option = document.createElement("option");
      option.value = lang.id;
      option.textContent = lang.name;
      select.appendChild(option);
    });
  } catch (err) {
    console.log("Language load error:", err);
  }
};

// 🆕 ADD ENTRY
window.addEntry = async () => {
  console.log("🔥 Add Entry Clicked");

  const formData = new FormData();

  const language_id = document.getElementById("languageSelect").value;

  if (!language_id) {
    alert("Please select a language");
    return;
  }

  // 🟢 ENTRY DATA
  formData.append("word", document.getElementById("word").value);
  formData.append(
    "transliteration",
    document.getElementById("transliteration").value,
  );
  formData.append("meaning", document.getElementById("meaning").value);
  formData.append("language_id", language_id);

  // 👤 RESOURCE PERSON DATA
  formData.append("name", document.getElementById("name").value);
  formData.append("tribe", document.getElementById("tribe").value);
  formData.append("village", document.getElementById("village").value);
  formData.append("contact", document.getElementById("contact").value);

  const consentValue = document.getElementById("consent").value;

  if (!consentValue) {
    alert("Please select consent");
    return;
  }

  formData.append("consent", consentValue);

  // 📁 FILES
  const image = document.getElementById("image").files[0];
  const audio = document.getElementById("audio").files[0];

  if (image) formData.append("image", image);
  if (audio) formData.append("audio", audio);

  try {
    const res = await apiRequest("/admin/entries", "POST", formData, true);

    alert(res.message || "Entry added successfully");

    setTimeout(() => {
      window.location.href = "/admin/dashboard.html";
    }, 500);
  } catch (error) {
    console.log("❌ Error:", error.message);
  }
};

// ➕ ADD VERIFIER
window.addVerifier = async () => {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("All fields required");
    return;
  }

  try {
    const res = await apiRequest("/auth/register", "POST", {
      username,
      password,
      role: "VERIFIER",
    });

    alert(res.message || "Verifier added successfully");

    setTimeout(() => {
      window.location.href = "/admin/dashboard.html";
    }, 500);
  } catch (err) {
    console.log(err);
  }
};

// 🚀 AUTO LOAD DROPDOWN WHEN PAGE LOADS
document.addEventListener("DOMContentLoaded", () => {
  loadLanguagesDropdown();
});
