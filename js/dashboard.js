//Dashboard statistics and charts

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
            data: [81, 31, 12],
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


// Temporary employee data
const recentEmployees = [
    {
        fullName: "Kasun Perera",
        email: "kasun@example.com",
        department: "IT",
        designation: "Software Engineer",
        employeeType: "Permanent",
        salary: 120000
    },
    {
        fullName: "Amaya Silva",
        email: "amaya@example.com",
        department: "HR",
        designation: "HR Executive",
        employeeType: "Contract",
        salary: 85000
    },
    {
        fullName: "Nimal Fernando",
        email: "nimal@example.com",
        department: "Finance",
        designation: "Accountant",
        employeeType: "Permanent",
        salary: 95000
    },
    {
        fullName: "Dinithi Jayasinghe",
        email: "dinithi@example.com",
        department: "Sales",
        designation: "Sales Assistant",
        employeeType: "Part-time",
        salary: 45000
    }
];
// Display recent employees
const recentEmployeesBody = document.getElementById("recentEmployeesBody");
let tableRows = "";
recentEmployees.forEach(employee => {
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
        </tr>
    `;
});
recentEmployeesBody.innerHTML = tableRows;


async function loadDashboard() {
    try {
        const [employees, departments] = await Promise.all([
            apiGet("/employees?select=*"),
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