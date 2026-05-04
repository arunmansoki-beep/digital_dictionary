import apiRequest from "./api.js";

const BASE_URL = "http://localhost:3000";

// 🔥 LOAD ALL ENTRIES (FOR FULL PAGE)
export const loadAllEntries = async () => {
  try {
    const res = await apiRequest("/learner/entries");
    renderEntries(res.data);
  } catch (err) {
    console.log(err);
  }
};

// 🔥 FEATURED ENTRIES (LIMITED FOR HOME PAGE)
export const loadFeaturedEntries = async () => {
  try {
    const res = await apiRequest("/learner/entries");

    const container = document.getElementById("featuredList");
    container.innerHTML = "";

    const featured = res.data.slice(0, 5);

    featured.forEach((e) => {
      const imageUrl = e.image_path
        ? BASE_URL + e.image_path
        : "https://via.placeholder.com/150";

      const audioUrl = e.audio_path ? BASE_URL + e.audio_path : null;

      const div = document.createElement("div");
      div.className = "entry-card";

      div.innerHTML = `
        <img src="${imageUrl}" />

        <div class="entry-content">
          <h3>${e.word}</h3>
          <p>${e.meaning}</p>

          ${
            audioUrl
              ? `<audio controls>
                   <source src="${audioUrl}">
                 </audio>`
              : ""
          }
        </div>
      `;

      container.appendChild(div);
    });
  } catch (err) {
    console.log(err);
  }
};

// 🔥 LOAD LANGUAGES (CARDS)
export const loadLanguages = async () => {
  try {
    const res = await apiRequest("/learner/languages");

    const container = document.getElementById("languageList");
    container.innerHTML = "";

    if (!res.data || res.data.length === 0) {
      container.innerHTML = "<p>No languages found</p>";
      return;
    }

    res.data.forEach((lang) => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerText = lang.name;

      div.onclick = () => window.openLanguage(lang.id, lang.name);

      container.appendChild(div);
    });
  } catch (err) {
    console.log(err);
  }
};

// 🔥 LOAD ENTRIES BY LANGUAGE
export const loadEntriesByLanguage = async (language_id) => {
  try {
    const res = await apiRequest(`/learner/entries/${language_id}`);
    renderEntries(res.data);
  } catch (err) {
    console.log(err);
  }
};

// 🔥 RENDER FULL ENTRY LIST (USED IN LANGUAGE PAGE)
const renderEntries = (entries) => {
  const container = document.getElementById("entryList");
  container.innerHTML = "";

  if (!entries || entries.length === 0) {
    container.innerHTML = "<p>No entries found</p>";
    return;
  }

  entries.forEach((e) => {
    const imageUrl = e.image_path
      ? BASE_URL + e.image_path
      : "https://via.placeholder.com/150";

    const audioUrl = e.audio_path ? BASE_URL + e.audio_path : null;

    const div = document.createElement("div");
    div.className = "entry-card";

    div.innerHTML = `
      <img src="${imageUrl}" alt="${e.word}" />

      <div class="entry-content">
        <h3>${e.word}</h3>

        <div class="transliteration">
          ${e.transliteration || ""}
        </div>

        <div class="meaning">
          ${e.meaning}
        </div>

        ${
          audioUrl
            ? `<audio controls>
                <source src="${audioUrl}" type="audio/mpeg">
               </audio>`
            : `<p>No audio</p>`
        }
      </div>
    `;

    container.appendChild(div);
  });
};
