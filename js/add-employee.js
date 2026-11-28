//Employee registration and validation

// Temporary department data
const departments = [
    { id: 1, name: "IT" },
    { id: 2, name: "HR" },
    { id: 3, name: "Finance" },
    { id: 4, name: "Sales" },
    { id: 5, name: "Operations" }
];

// Temporary designation data
const designations = [
    { id: 1, departmentId: 1, name: "Software Engineer" },
    { id: 2, departmentId: 1, name: "QA Engineer" },
    { id: 3, departmentId: 1, name: "UI/UX Designer" },
    { id: 4, departmentId: 2, name: "HR Manager" },
    { id: 5, departmentId: 2, name: "HR Executive" },
    { id: 6, departmentId: 3, name: "Accountant" },
    { id: 7, departmentId: 3, name: "Financial Analyst" },
    { id: 8, departmentId: 4, name: "Sales Manager" },
    { id: 9, departmentId: 4, name: "Sales Assistant" },
    { id: 10, departmentId: 5, name: "Operations Manager" },
    { id: 11, departmentId: 5, name: "Operations Assistant" }
];


const departmentSelect = document.getElementById("departmentId");
const designationSelect = document.getElementById("designationId");
const employeeForm = document.getElementById("employeeForm");

function loadDepartments() {
    departments.forEach(department => {
        const option = document.createElement("option");
        option.value = department.id;
        option.textContent = department.name;
        departmentSelect.appendChild(option);
    });
}

loadDepartments();
designationSelect.disabled = true;


departmentSelect.addEventListener("change", () => {
    const selectedDepartmentId = Number(departmentSelect.value);
    designationSelect.innerHTML = '<option value="">Select designation</option>';
    designationSelect.disabled = !selectedDepartmentId;

    const filteredDesignations = designations.filter(designation =>
        designation.departmentId === selectedDepartmentId
    );

    filteredDesignations.forEach(designation => {
        const option = document.createElement("option");
        option.value = designation.id;
        option.textContent = designation.name;
        designationSelect.appendChild(option);
    });
});


employeeForm.addEventListener("submit", event => {
    event.preventDefault();

    const employee = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        gender: document.getElementById("gender").value,
        departmentId: Number(departmentSelect.value),
        designationId: Number(designationSelect.value),
        employeeType: document.getElementById("employeeType").value,
        dateOfJoining: document.getElementById("dateOfJoining").value || null,
        salary: Number(document.getElementById("salary").value)
    };

    if (!employee.fullName) {
        alert("Please enter a valid full name.");
        return;
    }

    console.log("Employee Data:", employee);
    alert("Employee data collected successfully!");
});
