//Departments and designations

const departmentGrid = document.getElementById("departmentGrid");
const departmentStyles = {
    IT: {icon: "bi-laptop", color: "#6366f1"},
    HR: {icon: "bi-people", color: "#16a34a"},
    Finance: {icon: "bi-wallet2", color: "#d97706"},
    Sales: {icon: "bi-graph-up-arrow", color: "#0284c7"},
    Operations: {icon: "bi-gear", color: "#9333ea"}
};
function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}
async function loadDepartments() {
    try {
        const [departments, employees, designations] = await Promise.all([
            apiGet("/departments?select=*&order=id.asc"),
            apiGet("/employees?select=department_id,salary"),
            apiGet("/designations?select=*")
        ]);
        displayDepartments(departments, employees, designations);
    } catch (error) {
        console.error(error);
        departmentGrid.textContent = "Failed to load departments.";
    }
}
function displayDepartments(departments, employees, designations) {
    let cards = "";
    departments.forEach(department => {
        const departmentEmployees = employees.filter(employee =>
            employee.department_id === department.id
        );
        const departmentDesignations = designations.filter(designation =>
            designation.department_id === department.id
        );
        const totalSalary = departmentEmployees.reduce((total, employee) =>
            total + Number(employee.salary), 0
        );
        const style = departmentStyles[department.name] || {
            icon: "bi-building",
            color: "#6366f1"
        };
        cards += `
            <div class="department-card">
                <div class="department-icon"
                    style="background:${style.color}18;color:${style.color}">
                    <i class="bi ${style.icon}"></i>
                </div>
                <h5>${escapeHtml(department.name)}</h5>
                <small>Department Overview</small>
                <div class="department-stats">
                    <div>
                        <p>Employees</p>
                        <h3>${departmentEmployees.length}</h3>
                    </div>
                    <div>
                        <p>Designations</p>
                        <h3>${departmentDesignations.length}</h3>
                    </div>
                </div>
                <div class="department-payroll">
                    <p>Monthly Payroll</p>
                    <h5>Rs. ${totalSalary.toLocaleString("en-LK")}</h5>
                </div>
                <a class="department-view-btn"
                    href="/html/employees.html?department=${encodeURIComponent(department.name)}">
                    View Employees
                    <i class="bi bi-arrow-right"></i>
                </a>
            </div>
        `;
    });
    departmentGrid.innerHTML = cards || "<p>No departments found.</p>";
}
async function initializePage() {
    const session = await checkSession();
    if (session) {
        await loadDepartments();
    }
}
initializePage();
