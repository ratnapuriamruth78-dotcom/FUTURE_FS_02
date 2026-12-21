
const express = require("express");
const router = express.Router();

const {
    getLeads,
    addLead,
    updateLead,
    deleteLead
} = require("../controllers/leadsController");

router.get("/", getLeads);
router.post("/", addLead);
router.put("/:id", updateLead);
router.delete("/:id", deleteLead);

module.exports = router;
