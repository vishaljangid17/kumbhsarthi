const router = require("express").Router();
router.post("/", require("../controllers/issueController").createIssue);
module.exports = router;
