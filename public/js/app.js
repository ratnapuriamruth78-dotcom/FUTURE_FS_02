
const addLeadBtn = document.getElementById("addLeadBtn");
const leadForm = document.getElementById("leadForm");
const saveLeadBtn = document.getElementById("saveLeadBtn");
const leadList = document.getElementById("leadList");
const dashboardLink = document.getElementById("dashboardLink");
const followUpsLink = document.getElementById("followUpsLink");

const leadSection = document.getElementById("leadSection");
const followUpsSection = document.getElementById("followUpsSection");
const followUpsList = document.getElementById("followUpsList");
// Dashboard counter elements
const totalLeadsElement = document.getElementById("totalLeads");
const newLeadsElement = document.getElementById("newLeads");
const contactedLeadsElement = document.getElementById("contactedLeads");
const convertedLeadsElement = document.getElementById("convertedLeads");
const API_URL = "http://127.0.0.1:5000/api/leads";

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

// Update dashboard counters
updateDashboardStats(leads);
displayFollowUps(leads);

leadList.innerHTML = "";

leads.forEach(lead => displayLead(lead));

    }
     catch (error) {
        console.error(error);
        alert("Unable to load leads from the server.");
    }
}
// Update dashboard statistics
function updateDashboardStats(leads) {
    totalLeadsElement.textContent = leads.length;

    newLeadsElement.textContent = leads.filter(
        lead => lead.status.toLowerCase() === "new"
    ).length;

    contactedLeadsElement.textContent = leads.filter(
        lead => lead.status.toLowerCase() === "contacted"
    ).length;

    convertedLeadsElement.textContent = leads.filter(
        lead => lead.status.toLowerCase() === "converted"
    ).length;
}
// Display scheduled client follow-ups
function displayFollowUps(leads) {

    followUpsList.innerHTML = "";
const scheduledLeads = leads
    .filter(lead => lead.follow_up_date)
    .sort((a, b) =>
        new Date(a.follow_up_date) - new Date(b.follow_up_date)
    );
   

    if (scheduledLeads.length === 0) {
        followUpsList.textContent = "No scheduled follow-ups found.";
        return;
    }

    scheduledLeads.forEach(lead => {

        const card = document.createElement("div");
        card.className = "lead-card";

        card.innerHTML = `
            <h3>${lead.name}</h3>
            <p>Phone: ${lead.phone}</p>
            <p>Follow-up Date: ${String(lead.follow_up_date).slice(0, 10)}</p>
            <p>Details: ${lead.follow_up_notes || "No details added"}</p>
        `;

        followUpsList.appendChild(card);

    });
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

    const sourceElement = document.createElement("p");
    sourceElement.textContent = "Source: " + (lead.source || "Website");

    const statusElement = document.createElement("p");
    statusElement.textContent = "Status: " + lead.status;

    const notesElement = document.createElement("p");
    notesElement.textContent = "Notes: " + (lead.notes || "No notes added");

    const followUpDateElement = document.createElement("p");
    followUpDateElement.textContent =
        "Follow-up Date: " + (lead.follow_up_date
            ? String(lead.follow_up_date).slice(0, 10)
            : "Not scheduled");

    const followUpNotesElement = document.createElement("p");
    followUpNotesElement.textContent =
        "Follow-up Details: " + (lead.follow_up_notes || "No follow-up details");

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

        const updatedSource = prompt(
            "Enter source (Website, Instagram, Facebook, Referral, Other):",
            lead.source || "Website"
        );
        if (updatedSource === null || !updatedSource.trim()) return;

        const updatedStatus = prompt(
            "Enter status (New, Contacted, Converted):",
            lead.status
        );
        if (updatedStatus === null || !updatedStatus.trim()) return;

        const updatedNotes = prompt(
            "Enter client notes:",
            lead.notes || ""
        );
        if (updatedNotes === null) return;

        const updatedFollowUpDate = prompt(
            "Enter follow-up date (YYYY-MM-DD), or leave blank:",
            lead.follow_up_date
                ? String(lead.follow_up_date).slice(0, 10)
                : ""
        );
        if (updatedFollowUpDate === null) return;

        const updatedFollowUpNotes = prompt(
            "Enter follow-up details:",
            lead.follow_up_notes || ""
        );
        if (updatedFollowUpNotes === null) return;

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
                    source: updatedSource.trim(),
                    status: updatedStatus.trim(),
                    notes: updatedNotes.trim(),
                    follow_up_date: updatedFollowUpDate.trim() || null,
                    follow_up_notes: updatedFollowUpNotes.trim()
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
        const confirmDelete = confirm(
            "Are you sure you want to delete this lead?"
        );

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
        sourceElement,
        statusElement,
        notesElement,
        followUpDateElement,
        followUpNotesElement,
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
    const source = document.getElementById("leadSource").value;
    const status = document.getElementById("leadStatus").value;
    const notes = document.getElementById("leadNotes").value.trim();
    const followUpDate = document.getElementById("followUpDate").value;
    const followUpNotes = document.getElementById("followUpNotes").value.trim();

    if (!name || !email || !phone) {
        alert("Please fill in the name, email and phone number.");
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
                source,
                status,
                notes,
                follow_up_date: followUpDate || null,
                follow_up_notes: followUpNotes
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
        document.getElementById("leadSource").value = "Website";
        document.getElementById("leadStatus").value = "New";
        document.getElementById("leadNotes").value = "";
        document.getElementById("followUpDate").value = "";
        document.getElementById("followUpNotes").value = "";

        leadForm.style.display = "none";

        loadLeads();

    } catch (error) {
        alert(error.message);
    }
});
// Open Dashboard
dashboardLink.addEventListener("click", function (event) {

    event.preventDefault();

    leadSection.style.display = "block";
    followUpsSection.style.display = "none";

    dashboardLink.classList.add("active");
    followUpsLink.classList.remove("active");

});

// Open Follow-ups
followUpsLink.addEventListener("click", function (event) {

    event.preventDefault();

    leadSection.style.display = "none";
    followUpsSection.style.display = "block";

    dashboardLink.classList.remove("active");
    followUpsLink.classList.add("active");

});
// Load leads when the page opens
loadLeads();
