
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
departmentSelect.addEventListener("change", async () => {
    const departmentId = Number(departmentSelect.value);
    designationSelect.innerHTML = '<option value="">Select designation</option>';
    designationSelect.disabled = true;
    if (!departmentId) return;
    try {
        const designations = await apiGet(
            `/designations?department_id=eq.${departmentId}&select=*&order=id.asc`
        );
        if (Number(departmentSelect.value) !== departmentId) return;
        designations.forEach(designation => {
            const option = document.createElement("option");
            option.value = designation.id;
            option.textContent = designation.name;
            designationSelect.appendChild(option);
        });
        designationSelect.disabled = false;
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
        const result = await apiPost("/employees", employee);
        console.log("Employee saved:", result);
        alert("Employee registered successfully!");
        window.location.href = "employees.html";
    } catch (error) {
        console.error(error);
        alert("Failed to save employee.");
    } finally {
        saveButton.disabled = false;
        saveButton.innerHTML = '<i class="bi bi-check-lg"></i> Save Employee';
    }
});
async function initializePage() {
    const session = await checkSession();
    if (session) {
        await loadDepartments();
    }
}
initializePage();
