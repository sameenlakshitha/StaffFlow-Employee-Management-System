//Employee listing, searching, editing and deleting


// Temporary employee data
let employees = [];

const employeeTableBody = document.getElementById("employeeTableBody");
const employeeSearch = document.getElementById("employeeSearch");
const departmentFilter = document.getElementById("departmentFilter");
const typeFilter = document.getElementById("typeFilter");
const employeeCount = document.getElementById("employeeCount");

function displayEmployees(employeeList) {
    let tableRows = "";
    employeeList.forEach(employee => {
        const initials = employee.fullName.split(" ").map(name => name[0]).join("");
        const allowedTypes = ["permanent", "contract", "part-time"];
        const type = employee.employeeType.toLowerCase();
        const typeClass = allowedTypes.includes(type) ? type : "";
        tableRows += `
            <tr>
                <td>
                    <div class="employee-details">
                        <div class="employee-avatar">${escapeHtml(initials)}</div>
                        <div>
                            <p class="employee-name">${escapeHtml(employee.fullName)}</p>
                            <span class="employee-email">${escapeHtml(employee.email)}</span>
                        </div>
                    </div>
                </td>
                <td>${escapeHtml(employee.department)}</td>
                <td>${escapeHtml(employee.designation)}</td>
                <td>
                    <span class="type-badge ${typeClass}">
                        ${escapeHtml(employee.employeeType)}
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

// async function initializePage() {
//     const session = await checkSession();
//     if (session) {
//         await loadEmployees();
//     }
// }
// async function initializePage() {
//     const session = await checkSession();
//     if (!session) return;
//     try {
//         await loadDepartmentFilters();
//         const params = new URLSearchParams(window.location.search);
//         const selectedDepartment = params.get("department");
//         if (selectedDepartment) {
//             departmentFilter.value = selectedDepartment;
//         }
//         await loadEmployees();
//     } catch (error) {
//         console.error(error);
//         alert("Failed to initialize employees page.");
//     }
// }
// async function initializePage() {
//     const session = await checkSession();
//     if (!session) return;
//     await loadDepartmentFilters();
//     const urlParams = new URLSearchParams(window.location.search);
//     const department = urlParams.get("department");
//     const search = urlParams.get("search");
//     if (department) {
//         document.getElementById("departmentFilter").value = department;
//     }
//     if (search) {
//         document.getElementById("employeeSearch").value = search;
//     }
//     await loadEmployees();
// }

async function initializePage() {
    const session = await checkSession();
    if (!session) return;
    try {
        await loadDepartmentFilters();
        const params = new URLSearchParams(window.location.search);
        const department = params.get("department");
        const search = params.get("search");
        if (department) {
            departmentFilter.value = department;
        }
        if (search) {
            employeeSearch.value = search;
        }
        await loadEmployees();
    } catch (error) {
        console.error(error);
        alert("Failed to initialize employees page.");
    }
}


async function viewEmployee(id) {
    try {
        const data = await apiGet(
            `/employees?id=eq.${id}&select=*,departments(name),designations(name)`
        );
        if (!data || data.length === 0) {
            throw new Error("Employee not found.");
        }
        const employee = data[0];
        const initials = employee.full_name.trim().split(/\s+/)
            .slice(0, 2).map(name => name[0]).join("").toUpperCase();
        document.getElementById("viewAvatar").textContent = initials;
        document.getElementById("viewFullName").textContent = employee.full_name;
        document.getElementById("viewDesignation").textContent = employee.designations?.name || "N/A";
        document.getElementById("viewId").textContent = "EMP-" + String(employee.id).padStart(3, "0");
        document.getElementById("viewDepartment").textContent = employee.departments?.name || "N/A";
        document.getElementById("viewEmail").textContent = employee.email;
        document.getElementById("viewPhone").textContent = employee.phone || "N/A";
        document.getElementById("viewGender").textContent = employee.gender || "N/A";
        document.getElementById("viewJoiningDate").textContent = employee.date_of_joining || "N/A";
        document.getElementById("viewSalary").textContent =
            "Rs. " + Number(employee.salary).toLocaleString("en-LK", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        const typeBadge = document.getElementById("viewEmployeeType");
        typeBadge.textContent = employee.employee_type;
        typeBadge.className = "type-badge " + employee.employee_type.toLowerCase();
        document.getElementById("modalEditButton").onclick = () => {
            editEmployee(employee.id);
        };
        const modal = bootstrap.Modal.getOrCreateInstance(
            document.getElementById("employeeDetailsModal")
        );
        modal.show();
    } catch (error) {
        console.error(error);
        alert("Failed to load employee details.");
    }
}

function editEmployee(id) {
    window.location.href = `/html/add-employee.html?id=${id}`;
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
        filterEmployees();
    } catch (error) {
        console.error(error);
        alert("Failed to load employees.");
    }
}

async function loadDepartmentFilters() {
    const departments = await apiGet("/departments?select=*&order=name.asc");
    departmentFilter.innerHTML = '<option value="">All Departments</option>';
    departments.forEach(department => {
        const option = document.createElement("option");
        option.value = department.name;
        option.textContent = department.name;
        departmentFilter.appendChild(option);
    });
}

function filterEmployees() {
    const searchText = employeeSearch.value.toLowerCase().trim();
    const selectedDepartment = departmentFilter.value;
    const selectedType = typeFilter.value;
    const filteredEmployees = employees.filter(employee => {
        const matchesSearch =
            employee.fullName.toLowerCase().includes(searchText) ||
            employee.email.toLowerCase().includes(searchText) ||
            String(employee.id).includes(searchText);
        const matchesDepartment =
            selectedDepartment === "" ||
            employee.department === selectedDepartment;
        const matchesType =
            selectedType === "" ||
            employee.employeeType === selectedType;
        return matchesSearch && matchesDepartment && matchesType;
    });
    displayEmployees(filteredEmployees);
}

employeeSearch.addEventListener("input", filterEmployees);
departmentFilter.addEventListener("change", filterEmployees);
typeFilter.addEventListener("change", filterEmployees);

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}
initializePage();