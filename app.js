let user = null;
let course = null;

const $ = (id) => document.getElementById(id);

async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';
  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function notify(text, ok = true) {
  $('msg').textContent = text;
  $('msg').className = ok ? 'ok' : 'err';
}

function fill(listId, items, render) {
  const list = $(listId);
  list.innerHTML = '';
  if (!items.length) {
    const li = document.createElement('li');
    li.textContent = 'Nothing here yet.';
    list.appendChild(li);
    return;
  }
  items.forEach((item) => {
    const li = document.createElement('li');
    li.appendChild(render(item));
    list.appendChild(li);
  });
}

async function download(path, filename) {
  const res = await fetch(`/api${path}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });
  if (!res.ok) return notify('Download failed', false);
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
}

// ---------- Auth ----------

async function login(e) {
  e.preventDefault();
  try {
    const data = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: $('loginEmail').value, password: $('loginPass').value })
    });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    start();
  } catch (err) {
    notify(err.message, false);
  }
}

async function register(e) {
  e.preventDefault();
  try {
    await api('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: $('regName').value,
        email: $('regEmail').value,
        password: $('regPass').value,
        role: $('regRole').value
      })
    });
    notify('Account created. Please log in.');
  } catch (err) {
    notify(err.message, false);
  }
}

function logout() {
  localStorage.clear();
  location.reload();
}

// ---------- Dashboard ----------

function start() {
  user = JSON.parse(localStorage.getItem('user'));
  $('who').textContent = `${user.name} (${user.role})`;
  $('session').classList.remove('hidden');
  $('authView').classList.add('hidden');
  $('dashView').classList.remove('hidden');

  document.querySelectorAll('.adminOnly').forEach((el) =>
    el.classList.toggle('hidden', user.role !== 'admin'));
  document.querySelectorAll('.teacherOnly').forEach((el) =>
    el.classList.toggle('hidden', !['teacher', 'admin'].includes(user.role)));

  loadCourses();
}

async function loadCourses() {
  const courses = await api('/courses');
  fill('courseList', courses, (c) => {
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = `${c.code} - ${c.title} (${c.semester})`;
    a.onclick = (e) => { e.preventDefault(); openCourse(c); };
    return a;
  });
}

async function openCourse(c) {
  course = c;
  $('courseArea').classList.remove('hidden');
  $('courseTitle').textContent = `${c.code} - ${c.title}`;

  const [resources, assignments, announcements] = await Promise.all([
    api(`/resources/course/${c.id}`),
    api(`/assignments/course/${c.id}`),
    api(`/announcements/course/${c.id}`)
  ]);

  fill('resourceList', resources, (r) => {
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = r.title;
    a.onclick = (e) => { e.preventDefault(); download(`/resources/${r.id}/download`, r.file_path); };
    return a;
  });

  fill('assignmentList', assignments, (a) => {
    const wrap = document.createElement('div');
    wrap.textContent = `${a.title} | Due: ${new Date(a.deadline).toLocaleString()} | Marks: ${a.total_marks}`;

    if (user.role === 'student') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.pdf,.docx,.pptx';
      const btn = document.createElement('button');
      btn.textContent = 'Submit';
      btn.onclick = () => submitAssignment(a.id, input);
      wrap.append(document.createElement('br'), input, btn);
    } else {
      const btn = document.createElement('button');
      btn.textContent = 'View submissions';
      btn.onclick = () => viewSubmissions(a.id);
      wrap.appendChild(btn);
    }
    return wrap;
  });
  $('submissionList').innerHTML = '';

  fill('announcementList', announcements, (a) => {
    const d = document.createElement('div');
    d.textContent = `${a.message} (${a.posted_by}, ${new Date(a.posted_at).toLocaleDateString()})`;
    return d;
  });
}

async function submitAssignment(id, input) {
  if (!input.files[0]) return notify('Choose a file first', false);
  const form = new FormData();
  form.append('file', input.files[0]);
  try {
    await api(`/assignments/${id}/submit`, { method: 'POST', body: form });
    notify('Assignment submitted');
  } catch (err) {
    notify(err.message, false);
  }
}

async function viewSubmissions(assignmentId) {
  try {
    const subs = await api(`/assignments/${assignmentId}/submissions`);
    fill('submissionList', subs, (s) => {
      const wrap = document.createElement('span');
      wrap.textContent = `${s.student_name} | Marks: ${s.marks ?? 'not graded'} `;

      const dl = document.createElement('button');
      dl.textContent = 'Download';
      dl.onclick = () => download(`/assignments/submissions/${s.id}/download`, s.file_path);

      const grade = document.createElement('button');
      grade.textContent = 'Grade';
      grade.onclick = async () => {
        const marks = prompt('Enter marks');
        if (marks === null) return;
        try {
          await api(`/assignments/submissions/${s.id}/grade`, {
            method: 'PUT',
            body: JSON.stringify({ marks: Number(marks) })
          });
          viewSubmissions(assignmentId);
        } catch (err) {
          notify(err.message, false);
        }
      };

      wrap.append(dl, grade);
      return wrap;
    });
  } catch (err) {
    notify(err.message, false);
  }
}

// ---------- Teacher actions ----------

async function uploadResource(e) {
  e.preventDefault();
  if (!course) return notify('Select a course first', false);
  const form = new FormData();
  form.append('title', $('rTitle').value);
  form.append('file', $('rFile').files[0]);
  try {
    await api(`/resources/course/${course.id}`, { method: 'POST', body: form });
    notify('Resource uploaded');
    openCourse(course);
  } catch (err) {
    notify(err.message, false);
  }
}

async function createAssignment(e) {
  e.preventDefault();
  if (!course) return notify('Select a course first', false);
  try {
    await api('/assignments', {
      method: 'POST',
      body: JSON.stringify({
        course_id: course.id,
        title: $('aTitle').value,
        description: $('aDesc').value,
        deadline: $('aDeadline').value,
        total_marks: Number($('aMarks').value || 100)
      })
    });
    notify('Assignment created');
    openCourse(course);
  } catch (err) {
    notify(err.message, false);
  }
}

async function postAnnouncement(e) {
  e.preventDefault();
  if (!course) return notify('Select a course first', false);
  try {
    await api('/announcements', {
      method: 'POST',
      body: JSON.stringify({ course_id: course.id, message: $('annText').value })
    });
    $('annText').value = '';
    notify('Announcement posted');
    openCourse(course);
  } catch (err) {
    notify(err.message, false);
  }
}

// ---------- Admin actions ----------

async function createCourse(e) {
  e.preventDefault();
  try {
    await api('/courses', {
      method: 'POST',
      body: JSON.stringify({
        title: $('cTitle').value,
        code: $('cCode').value,
        semester: $('cSem').value,
        teacher_id: $('cTeacher').value || null
      })
    });
    notify('Course created');
    loadCourses();
  } catch (err) {
    notify(err.message, false);
  }
}

async function enrollStudent(e) {
  e.preventDefault();
  try {
    await api(`/courses/${$('eCourse').value}/enroll`, {
      method: 'POST',
      body: JSON.stringify({ student_id: $('eStudent').value })
    });
    notify('Student enrolled');
  } catch (err) {
    notify(err.message, false);
  }
}

// Restore the session if the user already logged in.
if (localStorage.getItem('token')) start();
