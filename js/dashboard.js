//Dashboard statistics and charts

//Bar chart
const salaryCanvas = document.getElementById("salaryChart");
const salaryChart = new Chart(salaryCanvas, {
    type: "bar",
    data: {
        labels: ["IT", "HR", "Finance", "Sales", "Operations"],
        datasets: [{
            label: "Monthly Salary (Rs.)",
            data: [4000000, 1500000, 2800000, 2100000, 1800000],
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
