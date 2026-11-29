//Employee listing, searching, editing and deleting
const urlParams = new URLSearchParams(window.location.search);
const employeeId = urlParams.get("id");
const isEditMode = employeeId !== null;

// Temporary employee data
let employees = [];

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

async function initializePage() {
    const session = await checkSession();
    if (session) {
        await loadEmployees();
    }
}
initializePage();


function viewEmployee(id) {
    console.log("View Employee ID:", id);
}
function editEmployee(id) {
    window.location.href = `add-employee.html?id=${id}`;
}
async function deleteEmployee(id) {
    const confirmed = confirm("Are you sure you want to delete this employee?");
    if (!confirmed) return;
    try {
        const result = await apiDelete(`/employees?id=eq.${id}`);
        if (!result || result.length === 0) {
            throw new Error("Employee was not deleted.");
        }
        alert("Employee deleted successfully!");
        await loadEmployees();
    } catch (error) {
        console.error(error);
        alert("Failed to delete employee.");
    }
}

async function loadEmployees() {
    try {
        const data = await apiGet(
            "/employees?select=*,departments(name),designations(name)&order=id.desc"
        );
        employees = data.map(employee => ({
            id: employee.id,
            fullName: employee.full_name,
            email: employee.email,
            department: employee.departments?.name || "N/A",
            designation: employee.designations?.name || "N/A",
            employeeType: employee.employee_type,
            salary: Number(employee.salary)
        }));
        displayEmployees(employees);
    } catch (error) {
        console.error(error);
        alert("Failed to load employees.");
    }
}