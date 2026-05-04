import apiRequest from "./api.js";

const BASE_URL = "http://localhost:3000";

// 📊 DASHBOARD
export const loadDashboard = async () => {
  try {
    const res = await apiRequest("/verifier/summary");

    document.getElementById("pendingCount").innerText = res.data?.pending || 0;

    document.getElementById("approvedCount").innerText =
      res.data?.approved || 0;

    const container = document.getElementById("entryList");
    if (container) container.innerHTML = "";
  } catch (err) {
    console.log(err);
  }
};

// 📋 LOAD PENDING
export const loadPendingEntries = async () => {
  try {
    const res = await apiRequest("/verifier/pending");

    const container = document.getElementById("entryList");
    container.innerHTML = "";

    if (!res.data || res.data.length === 0) {
      container.innerHTML = "<p>No pending entries</p>";
      return;
    }

    res.data.forEach((e) => {
      const imageUrl = e.image_path ? BASE_URL + e.image_path : "";

      const audioUrl = e.audio_path ? BASE_URL + e.audio_path : "";

      const div = document.createElement("div");
      div.className = "entry-card";

      div.innerHTML = `
        <img src="${imageUrl}" />

        <div class="entry-content">
          <h3>${e.word}</h3>
          <p class="meaning">${e.meaning}</p>

          ${
            audioUrl
              ? `<audio controls src="${audioUrl}"></audio>`
              : `<p>No audio</p>`
          }

          <div style="margin-top:10px;">
            <button onclick="approve(${e.id})">Approve</button>
            <button onclick="reject(${e.id})">Reject</button>
          </div>
        </div>
      `;

      container.appendChild(div);
    });
  } catch (err) {
    console.log(err);
  }
};

// ✅ APPROVE
window.approve = async (id) => {
  try {
    await apiRequest(`/verifier/approve/${id}`, "PUT");

    alert("Entry approved");

    loadPendingEntries();
    loadDashboard();
  } catch (err) {}
};

// ❌ REJECT
window.reject = async (id) => {
  try {
    await apiRequest(`/verifier/reject/${id}`, "PUT");

    alert("Entry rejected");

    loadPendingEntries();
    loadDashboard();
  } catch (err) {}
};

// 🚪 LOGOUT
window.logout = async () => {
  try {
    await apiRequest("/auth/logout", "POST");

    alert("Logout successful");

    window.location.href = "/index.html";
  } catch (err) {
    console.log(err);
  }
};
