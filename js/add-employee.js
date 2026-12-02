const urlParams = new URLSearchParams(window.location.search);
const employeeId = urlParams.get("id");
const isEditMode = employeeId !== null;
const departmentSelect = document.getElementById("departmentId");
const designationSelect = document.getElementById("designationId");
const employeeForm = document.getElementById("employeeForm");
async function loadDepartments() {
    try {
        const departments = await apiGet("/departments?select=*&order=id.asc");
        departmentSelect.innerHTML = '<option value="">Select department</option>';
        departments.forEach(department => {
            const option = document.createElement("option");
            option.value = department.id;
            option.textContent = department.name;
            departmentSelect.appendChild(option);
        });
    } catch (error) {
        console.error(error);
        alert("Failed to load departments.");
    }
}
designationSelect.disabled = true;
async function loadDesignations(departmentId) {
    designationSelect.innerHTML = '<option value="">Select designation</option>';
    designationSelect.disabled = true;
    if (!departmentId) return;
    const designations = await apiGet(
        `/designations?department_id=eq.${departmentId}&select=*&order=id.asc`
    );
    if (Number(departmentSelect.value) !== Number(departmentId)) return;
    designations.forEach(designation => {
        const option = document.createElement("option");
        option.value = designation.id;
        option.textContent = designation.name;
        designationSelect.appendChild(option);
    });
    designationSelect.disabled = false;
}
departmentSelect.addEventListener("change", async () => {
    try {
        await loadDesignations(Number(departmentSelect.value));
    } catch (error) {
        console.error(error);
        alert("Failed to load designations.");
    }
});
employeeForm.addEventListener("submit", async event => {
    event.preventDefault();
    const employee = {
        full_name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim() || null,
        gender: document.getElementById("gender").value || null,
        department_id: Number(departmentSelect.value),
        designation_id: Number(designationSelect.value),
        employee_type: document.getElementById("employeeType").value,
        date_of_joining: document.getElementById("dateOfJoining").value || null,
        salary: Number(document.getElementById("salary").value)
    };
    if (!employee.full_name || !employee.department_id || !employee.designation_id) {
        alert("Please complete all required fields.");
        return;
    }
    const saveButton = employeeForm.querySelector('button[type="submit"]');
    saveButton.disabled = true;
    saveButton.textContent = "Saving...";
    try {
        if (isEditMode) {
            const result = await apiPatch(`/employees?id=eq.${employeeId}`, employee);
            if (!result || result.length === 0) {
                throw new Error("Employee was not updated.");
            }
            alert("Employee updated successfully!");
        } else {
            await apiPost("/employees", employee);
            alert("Employee registered successfully!");
        }
        window.location.href = "/html/employees.html";
    } catch (error) {
        console.error(error);
        alert("Failed to save employee.");
    } finally {
        saveButton.disabled = false;
        saveButton.innerHTML = isEditMode
    ? '<i class="bi bi-check-lg"></i> Update Employee'
    : '<i class="bi bi-check-lg"></i> Save Employee';
    }
});

async function loadEmployeeDetails() {
    const data = await apiGet(`/employees?id=eq.${employeeId}&select=*`);
    if (data.length === 0) {
        throw new Error("Employee not found.");
    }
    const employee = data[0];
    document.getElementById("fullName").value = employee.full_name;
    document.getElementById("email").value = employee.email;
    document.getElementById("phone").value = employee.phone || "";
    document.getElementById("gender").value = employee.gender || "";
    document.getElementById("dateOfJoining").value = employee.date_of_joining || "";
    document.getElementById("employeeType").value = employee.employee_type;
    document.getElementById("salary").value = employee.salary;
    departmentSelect.value = employee.department_id;
    await loadDesignations(employee.department_id);
    designationSelect.value = employee.designation_id;
}

async function initializePage() {
    const session = await checkSession();
    if (!session) return;
    const saveButton = employeeForm.querySelector('button[type="submit"]');
    saveButton.disabled = true;
    try {
        await loadDepartments();
        if (isEditMode) {
            if (!/^[1-9]\d*$/.test(employeeId)) {
                throw new Error("Invalid employee ID.");
            }
            document.title = "StaffFlow | Edit Employee";
            document.getElementById("formTitle").textContent = "Edit Employee";
            document.getElementById("formDescription").textContent = "Update employee information.";
            saveButton.innerHTML = '<i class="bi bi-check-lg"></i> Update Employee';
            await loadEmployeeDetails();
        }
        saveButton.disabled = false;
    } catch (error) {
        console.error(error);
        alert("Failed to initialize employee form.");
        window.location.replace("/html/employees.html");
    }
}
initializePage();