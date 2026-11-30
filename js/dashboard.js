//Dashboard statistics and charts

const isDarkMode = localStorage.getItem("staffFlowTheme") === "dark";
Chart.defaults.color = isDarkMode ? "#94a3b8" : "#64748b";
Chart.defaults.borderColor = isDarkMode ? "#334155" : "#e2e8f0";

//Bar chart
const salaryCanvas = document.getElementById("salaryChart");
const salaryChart = new Chart(salaryCanvas, {
    type: "bar",
    data: {
        labels: [],
        datasets: [{
            label: "Monthly Salary (Rs.)",
            data: [],
            backgroundColor: "#6366f1",
            borderRadius: 6,
            borderSkipped: false
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

//Doughnut chart
const employmentCanvas = document.getElementById("employmentChart");
const employmentChart = new Chart(employmentCanvas, {
    type: "doughnut",
    data: {
        labels: ["Permanent", "Contract", "Part-time"],
        datasets: [{
            data: [0, 0, 0],
            backgroundColor: ["#6366f1", "#38bdf8", "#f59e0b"],
            borderWidth: 0,
            hoverOffset: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "70%",
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});


async function loadDashboard() {
    try {
        const [employees, departments] = await Promise.all([
            apiGet("/employees?select=*,departments(name),designations(name)&order=id.desc"),
            apiGet("/departments?select=*")
        ]);
        const totalEmployees = employees.length;
        const totalDepartments = departments.length;
        const totalSalary = employees.reduce((total, employee) =>
            total + Number(employee.salary), 0
        );
        const averageSalary = totalEmployees > 0
            ? totalSalary / totalEmployees
            : 0;
        document.getElementById("totalEmployees").textContent = totalEmployees;
        document.getElementById("totalDepartments").textContent = totalDepartments;
        document.getElementById("totalSalary").textContent =
            "Rs. " + totalSalary.toLocaleString("en-LK");
        document.getElementById("averageSalary").textContent =
            "Rs. " + averageSalary.toLocaleString("en-LK", {
                maximumFractionDigits: 2
            });
        updateSalaryChart(employees, departments);
        updateEmploymentChart(employees);
        updateSalaryChart(employees, departments);
        updateEmploymentChart(employees);
        displayRecentEmployees(employees);
    } catch (error) {
        console.error(error);
        alert("Failed to load dashboard statistics.");
    }
}

async function initializePage() {
    const session = await checkSession();
    if (session) {
        await loadDashboard();
    }
}
initializePage();

function updateSalaryChart(employees, departments) {
    const departmentNames = departments.map(department => department.name);
    const departmentSalaries = departments.map(department => {
        return employees
            .filter(employee => employee.department_id === department.id)
            .reduce((total, employee) => total + Number(employee.salary), 0);
    });
    salaryChart.data.labels = departmentNames;
    salaryChart.data.datasets[0].data = departmentSalaries;
    salaryChart.update();
}

function updateEmploymentChart(employees) {
    const employmentTypes = ["Permanent", "Contract", "Part-time"];
    const employmentCounts = employmentTypes.map(type => {
        return employees.filter(employee =>
            employee.employee_type === type
        ).length;
    });
    employmentChart.data.labels = employmentTypes;
    employmentChart.data.datasets[0].data = employmentCounts;
    employmentChart.update();
}


function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}
function displayRecentEmployees(employees) {
    const tableBody = document.getElementById("recentEmployeesBody");
    const recentEmployees = employees.slice(0, 5);
    let tableRows = "";
    recentEmployees.forEach(employee => {
        const initials = employee.full_name.trim().split(/\s+/)
            .slice(0, 2).map(name => name[0]).join("").toUpperCase();
        const typeClass = employee.employee_type.toLowerCase();
        tableRows += `
            <tr>
                <td>
                    <div class="employee-details">
                        <div class="employee-avatar">${escapeHtml(initials)}</div>
                        <div>
                            <p class="employee-name">${escapeHtml(employee.full_name)}</p>
                            <span class="employee-email">${escapeHtml(employee.email)}</span>
                        </div>
                    </div>
                </td>
                <td>${escapeHtml(employee.departments?.name || "N/A")}</td>
                <td>${escapeHtml(employee.designations?.name || "N/A")}</td>
                <td>
                    <span class="type-badge ${typeClass}">
                        ${escapeHtml(employee.employee_type)}
                    </span>
                </td>
                <td>Rs. ${Number(employee.salary).toLocaleString("en-LK")}</td>
            </tr>
        `;
    });
    tableBody.innerHTML = tableRows ||
        '<tr><td colspan="5" class="text-center py-4">No employees found</td></tr>';
}
