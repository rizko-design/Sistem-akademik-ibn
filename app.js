const STORAGE_KEY = 'ibn-academic-state-v1';

const initialState = {
  students: [
    { id: 1, nim: '202310001', name: 'Dewi Sartika', program: 'Teknik Informatika', semester: 4, status: 'Aktif' },
    { id: 2, nim: '202310002', name: 'Rizki Pratama', program: 'Manajemen', semester: 2, status: 'Aktif' },
    { id: 3, nim: '202310003', name: 'Siti Aisyah', program: 'Akuntansi', semester: 6, status: 'Aktif' }
  ],
  courses: [
    { id: 1, code: 'IF101', name: 'Algoritma & Struktur Data', credits: 3, lecturer: 'Dr. Arif' },
    { id: 2, code: 'MN201', name: 'Dasar Manajemen', credits: 2, lecturer: 'Rina Sari' }
  ],
  grades: [
    { id: 1, studentId: 1, courseId: 1, score: 88 },
    { id: 2, studentId: 2, courseId: 2, score: 76 }
  ]
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialState;
  } catch (error) {
    console.warn('Tidak dapat memuat data lokal', error);
    return initialState;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindNavigation() {
  document.querySelectorAll('.nav-item').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      document.querySelectorAll('.panel').forEach((panel) => panel.classList.remove('active-section'));
      document.getElementById(button.dataset.section).classList.add('active-section');
    });
  });
}

function bindForms() {
  document.getElementById('studentForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    state.students.push({
      id: Date.now(),
      nim: formData.get('nim'),
      name: formData.get('name'),
      program: formData.get('program'),
      semester: Number(formData.get('semester')),
      status: 'Aktif'
    });
    saveState();
    event.currentTarget.reset();
    render();
  });

  document.getElementById('courseForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    state.courses.push({
      id: Date.now(),
      code: formData.get('code'),
      name: formData.get('name'),
      credits: Number(formData.get('credits')),
      lecturer: formData.get('lecturer')
    });
    saveState();
    event.currentTarget.reset();
    render();
  });

  document.getElementById('gradeForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    state.grades.push({
      id: Date.now(),
      studentId: Number(formData.get('studentId')),
      courseId: Number(formData.get('courseId')),
      score: Number(formData.get('score'))
    });
    saveState();
    event.currentTarget.reset();
    render();
  });

  document.getElementById('studentSearch').addEventListener('input', renderStudents);
}

function renderStats() {
  document.getElementById('studentCount').textContent = state.students.length;
  document.getElementById('courseCount').textContent = state.courses.length;
  document.getElementById('gradeCount').textContent = state.grades.length;

  const list = document.getElementById('activityList');
  list.innerHTML = '';
  const recent = [
    `${state.students.length} mahasiswa terdaftar`,
    `${state.courses.length} mata kuliah aktif`,
    `${state.grades.length} entri nilai tersimpan`
  ];
  recent.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
}

function renderStudents() {
  const query = document.getElementById('studentSearch').value.toLowerCase();
  const rows = state.students.filter((student) => {
    const haystack = `${student.name} ${student.nim} ${student.program}`.toLowerCase();
    return haystack.includes(query);
  });

  const tbody = document.getElementById('studentTableBody');
  tbody.innerHTML = '';
  rows.forEach((student) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.nim}</td>
      <td>${student.name}</td>
      <td>${student.program}</td>
      <td>${student.semester}</td>
      <td>${student.status}</td>
    `;
    tbody.appendChild(row);
  });

  const select = document.getElementById('studentSelect');
  select.innerHTML = '';
  state.students.forEach((student) => {
    const option = document.createElement('option');
    option.value = student.id;
    option.textContent = `${student.name} (${student.nim})`;
    select.appendChild(option);
  });
}

function renderCourses() {
  const tbody = document.getElementById('courseTableBody');
  tbody.innerHTML = '';
  state.courses.forEach((course) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${course.code}</td>
      <td>${course.name}</td>
      <td>${course.credits}</td>
      <td>${course.lecturer}</td>
    `;
    tbody.appendChild(row);
  });

  const select = document.getElementById('courseSelect');
  select.innerHTML = '';
  state.courses.forEach((course) => {
    const option = document.createElement('option');
    option.value = course.id;
    option.textContent = `${course.code} - ${course.name}`;
    select.appendChild(option);
  });
}

function renderGrades() {
  const tbody = document.getElementById('gradeTableBody');
  tbody.innerHTML = '';
  state.grades.forEach((grade) => {
    const student = state.students.find((entry) => entry.id === grade.studentId);
    const course = state.courses.find((entry) => entry.id === grade.courseId);
    const row = document.createElement('tr');
    const status = grade.score >= 75 ? 'Lulus' : 'Perbaikan';
    row.innerHTML = `
      <td>${student ? student.name : '-'}</td>
      <td>${course ? course.name : '-'}</td>
      <td>${grade.score}</td>
      <td>${status}</td>
    `;
    tbody.appendChild(row);
  });
}

function render() {
  renderStats();
  renderStudents();
  renderCourses();
  renderGrades();
}

bindNavigation();
bindForms();
render();
