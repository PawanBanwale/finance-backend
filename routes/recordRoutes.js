const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const { createRecord, getRecords, deleteRecord } = require("../controllers/recordController");

router.post("/", auth, role("admin"), createRecord);
router.get("/", auth, getRecords);
router.delete("/:id", auth, role("admin"), deleteRecord);

module.exports = router;