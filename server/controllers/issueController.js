const Issue = require("../models/Issue");
exports.createIssue = async (req, res) => {
  const { category, location, description } = req.body || {};
  await Issue.create({ category, location, description });
  res.status(201).json({ success: true, message: "Report saved." });
};
