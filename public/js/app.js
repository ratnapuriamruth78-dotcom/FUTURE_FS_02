
const addLeadBtn = document.getElementById("addLeadBtn");
const leadForm = document.getElementById("leadForm");
const saveLeadBtn = document.getElementById("saveLeadBtn");
const leadList = document.getElementById("leadList");

const API_URL = "http://localhost:5000/api/leads";

// Show the form
addLeadBtn.addEventListener("click", function () {
    leadForm.style.display = "block";
});

// Load leads from MySQL
async function loadLeads() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load leads");
        }

        const leads = await response.json();

        leadList.innerHTML = "";

        leads.forEach(lead => displayLead(lead));

    } catch (error) {
        console.error(error);
        alert("Unable to load leads from the server.");
    }
}

// Display a lead
function displayLead(lead) {
    const leadCard = document.createElement("div");
    leadCard.className = "lead-card";

    const nameElement = document.createElement("h3");
    nameElement.textContent = lead.name;

    const emailElement = document.createElement("p");
    emailElement.textContent = "Email: " + lead.email;

    const phoneElement = document.createElement("p");
    phoneElement.textContent = "Phone: " + lead.phone;

    const statusElement = document.createElement("p");
    statusElement.textContent = "Status: " + lead.status;

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.marginRight = "10px";

    editBtn.addEventListener("click", async function () {
        const updatedName = prompt("Enter updated name:", lead.name);
        if (updatedName === null || !updatedName.trim()) return;

        const updatedEmail = prompt("Enter updated email:", lead.email);
        if (updatedEmail === null || !updatedEmail.trim()) return;

        const updatedPhone = prompt("Enter updated phone:", lead.phone);
        if (updatedPhone === null || !updatedPhone.trim()) return;

        const updatedStatus = prompt(
            "Enter status (New, Contacted, Interested, Converted):",
            lead.status
        );

        if (updatedStatus === null || !updatedStatus.trim()) return;

        try {
            const response = await fetch(`${API_URL}/${lead.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: updatedName.trim(),
                    email: updatedEmail.trim(),
                    phone: updatedPhone.trim(),
                    status: updatedStatus.trim()
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Update failed");
            }

            alert("Lead updated successfully!");
            loadLeads();

        } catch (error) {
            alert(error.message);
        }
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", async function () {
        const confirmDelete = confirm("Are you sure you want to delete this lead?");

        if (!confirmDelete) return;

        try {
            const response = await fetch(`${API_URL}/${lead.id}`, {
                method: "DELETE"
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Delete failed");
            }

            alert("Lead deleted successfully!");
            loadLeads();

        } catch (error) {
            alert(error.message);
        }
    });

    leadCard.append(
        nameElement,
        emailElement,
        phoneElement,
        statusElement,
        editBtn,
        deleteBtn
    );

    leadList.appendChild(leadCard);
}

// Add a new lead
saveLeadBtn.addEventListener("click", async function () {
    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const status = document.getElementById("leadStatus").value;

    if (!name || !email || !phone) {
        alert("Please fill in all fields.");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                phone,
                status
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to add lead");
        }

        alert("Lead added successfully!");

        document.getElementById("clientName").value = "";
        document.getElementById("clientEmail").value = "";
        document.getElementById("clientPhone").value = "";
        document.getElementById("leadStatus").value = "New";

        leadForm.style.display = "none";

        loadLeads();

    } catch (error) {
        alert(error.message);
    }
});

// Load leads when the page opens
loadLeads();
