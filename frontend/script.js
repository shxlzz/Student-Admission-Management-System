const API_URL = 'http://localhost:5000/api/students';
const form = document.getElementById('studentForm');
const tableBody = document.querySelector('#studentsTable tbody');
const searchInput = document.getElementById('searchInput');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

// Fetch and display students
async function loadStudents(search = '') {
  const url = search ? `${API_URL}?search=${search}` : API_URL;
  const res = await fetch(url);
  const result = await res.json();
  tableBody.innerHTML = '';
  result.data.forEach(s => {
    tableBody.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
        <td>${s.course}</td>
        <td>${s.age}</td>
        <td>
          <button class="edit-btn" onclick='editStudent(${JSON.stringify(s)})'>Edit</button>
          <button class="delete-btn" onclick="deleteStudent('${s._id}')">Delete</button>
        </td>
      </tr>`;
  });
}

// Form submit (Create / Update)
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('studentId').value;
  const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    course: document.getElementById('course').value,
    age: document.getElementById('age').value,
    address: document.getElementById('address').value,
  };

  // Frontend validation
  if (!/^[0-9]{10}$/.test(data.phone)) return alert('Phone must be 10 digits');
  if (data.age < 16 || data.age > 60) return alert('Age must be between 16 and 60');

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  alert(result.message || 'Done');
  if (result.success) {
    form.reset();
    document.getElementById('studentId').value = '';
    submitBtn.textContent = 'Admit Student';
    cancelBtn.style.display = 'none';
    loadStudents();
  }
});

// Edit student
function editStudent(s) {
  document.getElementById('studentId').value = s._id;
  document.getElementById('name').value = s.name;
  document.getElementById('email').value = s.email;
  document.getElementById('phone').value = s.phone;
  document.getElementById('course').value = s.course;
  document.getElementById('age').value = s.age;
  document.getElementById('address').value = s.address;
  submitBtn.textContent = 'Update Student';
  cancelBtn.style.display = 'inline-block';
  window.scrollTo(0, 0);
}

// Cancel edit
cancelBtn.addEventListener('click', () => {
  form.reset();
  document.getElementById('studentId').value = '';
  submitBtn.textContent = 'Admit Student';
  cancelBtn.style.display = 'none';
});

// Delete student
async function deleteStudent(id) {
  if (!confirm('Are you sure?')) return;
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  const result = await res.json();
  alert(result.message);
  loadStudents();
}

// Search
searchInput.addEventListener('input', (e) => loadStudents(e.target.value));

// Initial load
loadStudents();