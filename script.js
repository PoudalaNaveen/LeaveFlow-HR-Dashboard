let leaveRequests =
JSON.parse(localStorage.getItem("leaveRequests")) || [];

let currentFilter = "all";

// =====================
// SAVE DATA
// =====================

function saveData() {
    localStorage.setItem(
        "leaveRequests",
        JSON.stringify(leaveRequests)
    );
}

// =====================
// ADD REQUEST
// =====================

function addLeaveRequest() {

    const empName =
    document.getElementById("empName").value.trim();

    const empId =
    document.getElementById("empId").value.trim();

    const leaveType =
    document.getElementById("leaveType").value;

    const startDate =
    document.getElementById("startDate").value;

    const endDate =
    document.getElementById("endDate").value;

    const reason =
    document.getElementById("reason").value.trim();

    if (
        !empName ||
        !empId ||
        !startDate ||
        !endDate ||
        !reason
    ) {
        alert("Please fill all fields");
        return;
    }

    if (
        new Date(endDate) <
        new Date(startDate)
    ) {
        alert(
            "End date cannot be before start date"
        );
        return;
    }

    const request = {
        id: Date.now(),
        empName,
        empId,
        leaveType,
        startDate,
        endDate,
        reason,
        status: "Pending"
    };

    leaveRequests.push(request);

    saveData();

    alert(
        "Leave Request Submitted Successfully!"
    );

    clearForm();

    renderRequests();
}

// =====================
// CLEAR FORM
// =====================

function clearForm() {

    document.getElementById(
        "empName"
    ).value = "";

    document.getElementById(
        "empId"
    ).value = "";

    document.getElementById(
        "startDate"
    ).value = "";

    document.getElementById(
        "endDate"
    ).value = "";

    document.getElementById(
        "reason"
    ).value = "";
}

// =====================
// APPROVE
// =====================

function approveRequest(id) {

    leaveRequests.forEach(request => {

        if (request.id === id) {
            request.status = "Approved";
        }

    });

    saveData();

    alert(
        "Leave Request Approved"
    );

    renderRequests();
}

// =====================
// REJECT
// =====================

function rejectRequest(id) {

    leaveRequests.forEach(request => {

        if (request.id === id) {
            request.status = "Rejected";
        }

    });

    saveData();

    alert(
        "Leave Request Rejected"
    );

    renderRequests();
}

// =====================
// DELETE
// =====================

function deleteRequest(id) {

    const confirmDelete =
    confirm(
        "Are you sure you want to delete this request?"
    );

    if (!confirmDelete) {
        return;
    }

    leaveRequests =
    leaveRequests.filter(
        request => request.id !== id
    );

    saveData();

    renderRequests();
}

// =====================
// FILTER
// =====================

function filterRequests(status) {

    currentFilter = status;

    renderRequests();
}

// =====================
// SEARCH
// =====================

function searchRequests() {

    const searchValue =
    document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    const cards =
    document.querySelectorAll(
        ".request-card"
    );

    cards.forEach(card => {

        const employee =
        card
        .querySelector("h3")
        .textContent
        .toLowerCase();

        card.style.display =
        employee.includes(searchValue)
        ? "block"
        : "none";

    });
}

// =====================
// RENDER
// =====================

function renderRequests() {

    const container =
    document.getElementById(
        "requestContainer"
    );

    const emptyState =
    document.getElementById(
        "emptyState"
    );

    container.innerHTML = "";

    let approved = 0;
    let pending = 0;
    let rejected = 0;

    let visibleRequests = 0;

    const sortedRequests =
    [...leaveRequests].reverse();

    sortedRequests.forEach(request => {

        if (
            currentFilter !== "all" &&
            request.status.toLowerCase()
            !== currentFilter
        ) {
            return;
        }

        visibleRequests++;

        if (
            request.status === "Approved"
        ) {
            approved++;
        }

        if (
            request.status === "Pending"
        ) {
            pending++;
        }

        if (
            request.status === "Rejected"
        ) {
            rejected++;
        }

        const start =
        new Date(request.startDate);

        const end =
        new Date(request.endDate);

        const duration =
        Math.ceil(
            (end - start) /
            (1000 * 60 * 60 * 24)
        ) + 1;

        container.innerHTML += `

        <div class="request-card">

            <h3>${request.empName}</h3>

            <p>
            <b>Employee ID:</b>
            ${request.empId}
            </p>

            <p>
            <b>Leave Type:</b>
            ${request.leaveType}
            </p>

            <p>
            <b>Start Date:</b>
            ${request.startDate}
            </p>

            <p>
            <b>End Date:</b>
            ${request.endDate}
            </p>

            <p>
            <b>Total Days:</b>
            ${duration}
            </p>

            <p>
            <b>Reason:</b>
            ${request.reason}
            </p>

            <span class="
            status
            ${request.status.toLowerCase()}
            ">
            ${request.status}
            </span>

            <div class="actions">

                <button
                class="approve-btn"
                onclick="approveRequest(${request.id})">
                Approve
                </button>

                <button
                class="reject-btn"
                onclick="rejectRequest(${request.id})">
                Reject
                </button>

                <button
                class="delete-btn"
                onclick="deleteRequest(${request.id})">
                Delete
                </button>

            </div>

        </div>

        `;
    });

    if (visibleRequests === 0) {

        emptyState.style.display =
        "block";

    } else {

        emptyState.style.display =
        "none";
    }

    document.getElementById(
        "totalRequests"
    ).textContent =
    leaveRequests.length;

    document.getElementById(
        "approvedLeaves"
    ).textContent =
    approved;

    document.getElementById(
        "pendingLeaves"
    ).textContent =
    pending;

    document.getElementById(
        "rejectedLeaves"
    ).textContent =
    rejected;

    const uniqueEmployees =
    new Set(
        leaveRequests.map(
            request => request.empId
        )
    );

    document.getElementById(
        "totalEmployees"
    ).textContent =
    uniqueEmployees.size;
}

// =====================
// DARK MODE
// =====================

const themeBtn =
document.getElementById(
    "themeToggle"
);

if (
    localStorage.getItem("theme")
    === "dark"
) {

    document.body.classList.add(
        "dark-mode"
    );

    themeBtn.innerText =
    "☀️ Light Mode";
}

themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark-mode"
        );

        if (
            document.body.classList.contains(
                "dark-mode"
            )
        ) {

            localStorage.setItem(
                "theme",
                "dark"
            );

            themeBtn.innerText =
            "☀️ Light Mode";

        } else {

            localStorage.setItem(
                "theme",
                "light"
            );

            themeBtn.innerText =
            "🌙 Dark Mode";
        }
    }
);

// =====================
// INITIAL LOAD
// =====================

renderRequests();