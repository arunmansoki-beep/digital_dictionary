const BASE_URL = "http://localhost:3000/api";

const apiRequest = async (
  endpoint,
  method = "GET",
  body = null,
  isFormData = false,
) => {
  try {
    const options = {
      method,
      credentials: "include", // 🔥 required for sessions
    };

    if (body) {
      if (isFormData) {
        options.body = body;
      } else {
        options.headers = {
          "Content-Type": "application/json",
        };
        options.body = JSON.stringify(body);
      }
    }

    const response = await fetch(BASE_URL + endpoint, options);

    let data;

    try {
      data = await response.json();
    } catch (err) {
      // ✅ Handles empty/non-JSON responses safely
      return {
        success: true,
        message: "Request completed",
      };
    }

    // ❗ Only throw error if HTTP status is bad
    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  } catch (error) {
    alert(error.message);
    throw error;
  }
};

export default apiRequest;
