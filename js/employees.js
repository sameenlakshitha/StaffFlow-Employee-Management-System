//Employee listing, searching, editing and deleting


// Temporary employee data
const employees = [
    {
        id: 1,
        fullName: "Kasun Perera",
        email: "kasun@example.com",
        department: "IT",
        designation: "Software Engineer",
        employeeType: "Permanent",
        salary: 120000
    },
    {
        id: 2,
        fullName: "Amaya Silva",
        email: "amaya@example.com",
        department: "HR",
        designation: "HR Executive",
        employeeType: "Contract",
        salary: 85000
    },
    {
        id: 3,
        fullName: "Nimal Fernando",
        email: "nimal@example.com",
        department: "Finance",
        designation: "Accountant",
        employeeType: "Permanent",
        salary: 95000
    },
    {
        id: 4,
        fullName: "Dinithi Jayasinghe",
        email: "dinithi@example.com",
        department: "Sales",
        designation: "Sales Assistant",
        employeeType: "Part-time",
        salary: 45000
    }
];

const employeeTableBody = document.getElementById("employeeTableBody");
const employeeCount = document.getElementById("employeeCount");

function displayEmployees(employeeList) {
    let tableRows = "";
    employeeList.forEach(employee => {
        const initials = employee.fullName.split(" ").map(name => name[0]).join("");
        const typeClass = employee.employeeType.toLowerCase();
        tableRows += `
            <tr>
                <td>
                    <div class="employee-details">
                        <div class="employee-avatar">${initials}</div>
                        <div>
                            <p class="employee-name">${employee.fullName}</p>
                            <span class="employee-email">${employee.email}</span>
                        </div>
                    </div>
                </td>
                <td>${employee.department}</td>
                <td>${employee.designation}</td>
                <td>
                    <span class="type-badge ${typeClass}">
                        ${employee.employeeType}
                    </span>
                </td>
                <td>Rs. ${employee.salary.toLocaleString("en-LK")}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view-btn"
                            onclick="viewEmployee(${employee.id})"
                            title="View Employee" aria-label="View Employee">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="action-btn edit-btn"
                            onclick="editEmployee(${employee.id})"
                            title="Edit Employee" aria-label="Edit Employee">
                            <i class="bi bi-pencil-square"></i>
                        </button>
                        <button class="action-btn delete-btn"
                            onclick="deleteEmployee(${employee.id})"
                            title="Delete Employee" aria-label="Delete Employee">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    employeeTableBody.innerHTML = tableRows || `
        <tr>
            <td colspan="6" class="text-center py-5">
                No employees found
            </td>
        </tr>
    `;
    employeeCount.textContent = employeeList.length + " Employees";
}

displayEmployees(employees);


function viewEmployee(id) {
    console.log("View Employee ID:", id);
}
function editEmployee(id) {
    console.log("Edit Employee ID:", id);
}
function deleteEmployee(id) {
    console.log("Delete Employee ID:", id);
}
