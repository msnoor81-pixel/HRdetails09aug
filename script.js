const employees = [
  { name: 'Aisha Patel', role: 'HR Manager', department: 'People Ops', location: 'Austin', status: 'Active' },
  { name: 'Noah Kim', role: 'Recruiter', department: 'Talent', location: 'Seattle', status: 'On Leave' },
  { name: 'Lina Wong', role: 'Payroll Specialist', department: 'Finance', location: 'Boston', status: 'Contract' }
];

const employeeList = document.getElementById('employeeList');
const employeeForm = document.getElementById('employeeForm');
const summaryCount = document.getElementById('summaryCount');
const searchInput = document.getElementById('searchInput');

function getStatusClass(status) {
  return ['Active', 'On Leave', 'Contract'].includes(status) ? status : 'Active';
}

function renderEmployees(filter = '') {
  const query = filter.trim().toLowerCase();
  const filteredEmployees = employees.filter(emp => {
    const combined = `${emp.name} ${emp.role} ${emp.department} ${emp.location} ${emp.status}`.toLowerCase();
    return combined.includes(query);
  });

  employeeList.innerHTML = filteredEmployees.length
    ? filteredEmployees.map(emp => `
      <div class="employee-card">
        <div class="employee-meta">
          <h3>${emp.name}</h3>
          <p><strong>Role:</strong> ${emp.role}</p>
          <p><strong>Department:</strong> ${emp.department}</p>
          <p><strong>Location:</strong> ${emp.location}</p>
        </div>
        <div>
          <span class="badge ${getStatusClass(emp.status)}">${emp.status}</span>
        </div>
      </div>
    `).join('')
    : '<p class="empty-state">No employees match your search.</p>';

  summaryCount.textContent = `${filteredEmployees.length} employee${filteredEmployees.length === 1 ? '' : 's'}`;
}

employeeForm.addEventListener('submit', event => {
  event.preventDefault();

  const newEmployee = {
    name: document.getElementById('nameInput').value.trim(),
    role: document.getElementById('roleInput').value.trim(),
    department: document.getElementById('departmentInput').value.trim(),
    location: document.getElementById('locationInput').value.trim(),
    status: document.getElementById('statusSelect').value
  };

  if (!newEmployee.name || !newEmployee.role || !newEmployee.department || !newEmployee.location) {
    return;
  }

  employees.unshift(newEmployee);
  employeeForm.reset();
  searchInput.value = '';
  renderEmployees();
});

searchInput.addEventListener('input', event => {
  renderEmployees(event.target.value);
});

renderEmployees();
