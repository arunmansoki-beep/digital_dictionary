const Entry = require("../models/Entry");

// 📊 DASHBOARD SUMMARY
const getSummary = async () => {
  const pending = await Entry.countByStatus("PENDING");
  const approved = await Entry.countByStatus("APPROVED");

  return { pending, approved };
};

// 📋 GET PENDING ENTRIES
const getPending = async () => {
  return await Entry.getByStatus("PENDING");
};

// 🌍 GET ALL APPROVED ENTRIES
const getAllEntries = async () => {
  return await Entry.getAllEntries();
};

// 🆕 CREATE ENTRY
const createEntry = async (data) => {
  if (!data) {
    throw new Error("Entry data is required");
  }

  return await Entry.createEntry(data);
};

// ✅ APPROVE ENTRY
const approve = async (id) => {
  if (!id) {
    throw new Error("Entry ID is required");
  }

  return await Entry.updateStatus(id, "APPROVED");
};

// ❌ REJECT ENTRY
const reject = async (id) => {
  if (!id) {
    throw new Error("Entry ID is required");
  }

  return await Entry.updateStatus(id, "REJECTED");
};

// 🔥 EXPORT
module.exports = {
  getSummary,
  getPending,
  getAllEntries,
  createEntry,
  approve,
  reject,
};
