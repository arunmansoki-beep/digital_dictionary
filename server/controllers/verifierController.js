const entryService = require("../services/entryService");

exports.getSummary = async (req, res, next) => {
  try {
    const data = await entryService.getSummary();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getPendingEntries = async (req, res, next) => {
  try {
    const data = await entryService.getPending();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.approveEntry = async (req, res, next) => {
  try {
    await entryService.approve(req.params.id);
    res.json({ success: true, message: "Approved" });
  } catch (err) {
    next(err);
  }
};

exports.rejectEntry = async (req, res, next) => {
  try {
    await entryService.reject(req.params.id);
    res.json({ success: true, message: "Rejected" });
  } catch (err) {
    next(err);
  }
};
