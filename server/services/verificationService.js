// server/services/verificationService.js

const Entry = require('../models/Entry');

// Get pending entries
const getPendingEntries = async () => {
    return await Entry.getPendingEntries();
};

// Approve entry
const approveEntry = async (id) => {

    if (!id) {
        throw new Error('Entry ID is required');
    }

    await Entry.approveEntry(id);

    return { message: 'Entry approved successfully' };
};

// Reject entry
const rejectEntry = async (id) => {

    if (!id) {
        throw new Error('Entry ID is required');
    }

    await Entry.deleteEntry(id);

    return { message: 'Entry rejected and deleted' };
};

module.exports = {
    getPendingEntries,
    approveEntry,
    rejectEntry
};