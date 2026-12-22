
const db = require("../config/db");

// Get all leads
exports.getLeads = (req, res) => {
    const sql = "SELECT * FROM leads ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(200).json(results);
    });
};

// Add a new lead
exports.addLead = (req, res) => {
    const {
        name,
        email,
        phone,
        status,
        source,
        notes,
        follow_up_date,
        follow_up_notes
    } = req.body;

    if (!name || !email || !phone) {
        return res.status(400).json({
            message: "Name, email and phone are required."
        });
    }

    const sql = `
        INSERT INTO leads
        (name, email, phone, status, source, notes,
         follow_up_date, follow_up_notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            name,
            email,
            phone,
            status || "New",
            source || "Website",
            notes || null,
            follow_up_date || null,
            follow_up_notes || null
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.status(201).json({
                message: "Lead added successfully!",
                id: result.insertId
            });
        }
    );
};

// Update a lead
exports.updateLead = (req, res) => {
    const {
        name,
        email,
        phone,
        status,
        source,
        notes,
        follow_up_date,
        follow_up_notes
    } = req.body;

    const { id } = req.params;

    const sql = `
        UPDATE leads
        SET name = ?, email = ?, phone = ?, status = ?,
            source = ?, notes = ?, follow_up_date = ?,
            follow_up_notes = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            name,
            email,
            phone,
            status,
            source || "Website",
            notes || null,
            follow_up_date || null,
            follow_up_notes || null,
            id
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Lead not found."
                });
            }

            res.json({
                message: "Lead updated successfully!"
            });
        }
    );
};

// Delete a lead
exports.deleteLead = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM leads WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Lead not found."
                });
            }

            res.json({
                message: "Lead deleted successfully!"
            });
        }
    );
};
