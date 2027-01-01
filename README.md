# CampusConnect: Student Resource Management System

![Status](https://img.shields.io/badge/Status-Semester%20Project-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933)
![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1)
![Semester](https://img.shields.io/badge/Fall-2026-orange)

> A centralized, secure, and searchable platform for course resources, assignments, and announcements.

## Group Details

**Group Name:** CampusConnect
**Group Size:** 2

| S.No | Student Name | Roll Number | Email |
|------|--------------|-------------|-------|
| 1 | Khursheed Mehmood Khan | S26BARIN1M01208 | khurshidkhanjaffar@gmail.com |
| 2 | Muhammad Irfan | S26BARIN1M01200 | irfankhankhetran1122@gmail.com |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Objectives](#2-objectives)
3. [Scope](#3-scope)
4. [Users and Roles](#4-users-and-roles)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Technology Stack](#7-technology-stack)
8. [Languages Used](#8-languages-used)
9. [System Architecture](#9-system-architecture)
10. [Database Design](#10-database-design)
11. [Main Modules and Workflow](#11-main-modules-and-workflow)
12. [Testing Plan](#12-testing-plan)
13. [Limitations](#13-limitations)
14. [Future Enhancements](#14-future-enhancements)
15. [Conclusion](#15-conclusion)
- [Project Structure](#project-structure)
- [How to Run](#how-to-run)
- [Source Code](#source-code)

---

## 1. Introduction

CampusConnect is a web application that brings course materials, assignments, deadlines, and announcements into one place. Currently, teachers share notes through WhatsApp groups and email, and students often miss deadlines or cannot find old material. CampusConnect solves this with a central, searchable, role-based system.

## 2. Objectives

- Provide one platform for course resources and announcements.
- Allow teachers to publish notes, assignments, and deadlines per course.
- Allow students to access materials, submit assignments, and track deadlines.
- Protect data with role-based login (Admin, Teacher, Student).
- Keep a clean, searchable archive of materials by semester and course.

## 3. Scope

**Included:** user registration and login, course management, resource upload and download, assignment creation and submission, deadline calendar, announcements, search and filter.

**Not included:** online payments, video streaming, mobile app, plagiarism detection.

## 4. Users and Roles

| Role | Responsibilities |
|------|------------------|
| **Admin** | Creates courses, assigns teachers and students, manages accounts |
| **Teacher** | Uploads resources, creates assignments and announcements, views and grades submissions |
| **Student** | Views enrolled courses, downloads resources, submits assignments, tracks deadlines |

```mermaid
flowchart LR
    Admin((Admin)) --> UC1[Manage Courses]
    Admin --> UC2[Manage Accounts]
    Teacher((Teacher)) --> UC3[Upload Resources]
    Teacher --> UC4[Create Assignments]
    Teacher --> UC5[Post Announcements]
    Teacher --> UC6[Grade Submissions]
    Student((Student)) --> UC7[View Courses]
    Student --> UC8[Download Resources]
    Student --> UC9[Submit Assignments]
    Student --> UC10[View Deadlines]
```

## 5. Functional Requirements

1. User registration and login with hashed passwords.
2. Role-based access control on every page and API route.
3. Course creation, enrollment, and listing.
4. Upload and download of files (PDF, DOCX, PPTX) up to a size limit.
5. Assignment creation with title, description, deadline, and marks.
6. Assignment submission by students, one submission per student per assignment (resubmission allowed before deadline).
7. Deadline calendar showing upcoming assignments.
8. Announcements per course.
9. Search resources by title, course, and semester.

## 6. Non-Functional Requirements

- **Security:** passwords hashed with bcrypt; SQL injection prevented with parameterized queries; login sessions expire after inactivity.
- **Usability:** responsive layout that works on phone and desktop.
- **Performance:** pages load within 2 seconds on a normal connection.
- **Maintainability:** code split into routes, controllers, and models.

## 7. Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js with Express |
| Database | MySQL |
| Authentication | JWT or express-session with bcrypt |
| File Storage | Local uploads folder, served through an Express route with access checks |
| Version Control | Git and GitHub |

## 8. Languages Used

The percentages below are calculated from the size of each source file (in bytes), the same way GitHub measures languages. Configuration and documentation files are excluded.

| Language | Files | Share |
|----------|-------|-------|
| JavaScript | 12 | 77.0% |
| HTML | 1 | 12.3% |
| SQL | 1 | 7.5% |
| CSS | 1 | 3.2% |

```text
JavaScript 77.0%; HTML 12.3%; SQL 7.5%; CSS 3.2%
```

---

## 9. System Architecture

CampusConnect follows a three-tier architecture.

```mermaid
flowchart TB
    subgraph P["Presentation Layer"]
        A1[Admin Pages]
        A2[Teacher Pages]
        A3[Student Pages]
    end
    subgraph A["Application Layer (Express.js)"]
        R1[Auth Routes]
        R2[Course Routes]
        R3[Resource Routes]
        R4[Assignment Routes]
        R5[Announcement Routes]
        M[Auth and Role Middleware]
    end
    subgraph D["Data Layer"]
        DB[(MySQL Database)]
        F[/Uploads Folder/]
    end
    P -->|HTTP Requests| M
    M --> R1 & R2 & R3 & R4 & R5
    R1 & R2 & R4 & R5 --> DB
    R3 --> DB
    R3 --> F
    DB -->|Results| P
```

**Request flow:** The browser sends a request to an Express route. Middleware verifies the session and role. The controller runs a query on MySQL, and the result is returned as JSON or a rendered page.

## 10. Database Design

```mermaid
erDiagram
    USERS ||--o{ COURSES : teaches
    USERS ||--o{ ENROLLMENTS : enrolls
    COURSES ||--o{ ENROLLMENTS : has
    COURSES ||--o{ RESOURCES : contains
    COURSES ||--o{ ASSIGNMENTS : contains
    COURSES ||--o{ ANNOUNCEMENTS : publishes
    ASSIGNMENTS ||--o{ SUBMISSIONS : receives
    USERS ||--o{ SUBMISSIONS : submits

    USERS {
        int id PK
        string name
        string email UK
        string password_hash
        string role
        datetime created_at
    }
    COURSES {
        int id PK
        string title
        string code
        string semester
        int teacher_id FK
    }
    ENROLLMENTS {
        int id PK
        int student_id FK
        int course_id FK
    }
    RESOURCES {
        int id PK
        int course_id FK
        string title
        string file_path
        int uploaded_by FK
        datetime uploaded_at
    }
    ASSIGNMENTS {
        int id PK
        int course_id FK
        string title
        text description
        datetime deadline
        int total_marks
    }
    SUBMISSIONS {
        int id PK
        int assignment_id FK
        int student_id FK
        string file_path
        datetime submitted_at
        int marks
    }
    ANNOUNCEMENTS {
        int id PK
        int course_id FK
        text message
        int posted_by FK
        datetime posted_at
    }
```

**Key constraints:** `enrollments` has a unique pair (student_id, course_id). `submissions` has a unique pair (assignment_id, student_id).

## 11. Main Modules and Workflow

| Module | Description |
|--------|-------------|
| **Login** | Checks email and password hash, creates a session, redirects by role |
| **Course** | Admin creates a course, assigns a teacher, and enrolls students |
| **Resource** | Teacher uploads a file; students download it after an access check |
| **Assignment** | Teacher creates an assignment; students submit before the deadline; teacher grades |
| **Calendar** | Shows assignments from enrolled courses due in the next 30 days |
| **Announcement** | Teacher posts a message visible to all enrolled students |

### Assignment Submission Workflow

```mermaid
flowchart TD
    S([Student opens assignment]) --> U[Uploads file]
    U --> C{Before deadline?}
    C -- Yes --> V{Valid file type?}
    C -- No --> X[Reject submission]
    V -- Yes --> Save[Save submission]
    V -- No --> E[Show error]
    Save --> T([Teacher grades and returns marks])
```

## Project Structure

```
Fall-2026-Semester-Project/
├── public/                  # Frontend (dashboard)
│   ├── index.html
│   ├── app.js
│   └── style.css
├── src/                     # Backend (Node.js + Express)
│   ├── server.js            # App entry point
│   ├── db.js                # MySQL connection pool
│   ├── access.js            # Course access checks
│   ├── upload.js            # File upload settings
│   ├── seed.js              # Creates the first admin account
│   ├── middleware/
│   │   └── auth.js          # Login and role checks
│   └── routes/
│       ├── auth.js
│       ├── courses.js
│       ├── resources.js
│       ├── assignments.js
│       └── announcements.js
├── schema.sql               # MySQL database schema
├── .env.example             # Environment variable template
├── package.json
└── README.md
```

## How to Run

1. Install Node.js (LTS) and MySQL.
2. Create the database: `mysql -u root -p < schema.sql`
3. Copy `.env.example` to `.env` and fill in your MySQL password and a JWT secret.
4. Install packages: `npm install`
5. Create the admin account: `npm run seed`
6. Start the server: `npm start`
7. Open `http://localhost:3000` in your browser.

The default admin login comes from `.env.example` (`admin@campus.local` / `Admin@123`). Change it before you use the app.

---

## 12. Testing Plan

- **Unit tests:** password hashing, deadline check, file type validation.
- **Integration tests:** login flow, enrollment, upload and download, and rejection of submissions after the deadline.
- **User acceptance:** one teacher and two students test the full workflow.
- **Key test cases:** valid login, wrong password, student accessing a teacher-only route (must be blocked), and upload of an unsupported file type (must be rejected).

## 13. Limitations

- Files are stored locally, not in cloud storage.
- There are no real-time notifications; students must refresh to see new items.
- Plagiarism checking is not included.

## 14. Future Enhancements

- Email or push notifications for new assignments.
- Cloud storage for files.
- Online quizzes.
- Mobile application.

## 15. Conclusion

CampusConnect replaces scattered academic communication with one organized, secure, and searchable platform. The project applies database design, web development, authentication, and access control learned during the semester.

---

## Source Code

The complete source code is included below. Click any file name to expand it. The same files are also stored in this repository.

<details>
<summary><b><code>package.json</code></b></summary>

```json
{
  "name": "campusconnect",
  "version": "1.0.0",
  "description": "CampusConnect: Student Resource Management System",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "seed": "node src/seed.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "dotenv": "^16.4.5",
    "express": "^5.0.0",
    "jsonwebtoken": "^9.0.2",
    "multer": "^1.4.5-lts.1",
    "mysql2": "^3.11.0"
  }
}
```

</details>

<details>
<summary><b><code>.env.example</code></b></summary>

```bash
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=campusconnect
JWT_SECRET=change_this_to_a_long_random_string
ADMIN_EMAIL=admin@campus.local
ADMIN_PASSWORD=Admin@123
```

</details>

<details>
<summary><b><code>schema.sql</code></b></summary>

```sql
CREATE DATABASE IF NOT EXISTS campusconnect;
USE campusconnect;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'teacher', 'student') NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  code VARCHAR(20) NOT NULL,
  semester VARCHAR(30) NOT NULL,
  teacher_id INT NULL,
  FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  UNIQUE KEY uq_enroll (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS resources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  uploaded_by INT NOT NULL,
  uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (uploaded_by) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  deadline DATETIME NOT NULL,
  total_marks INT DEFAULT 100,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL,
  student_id INT NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  marks INT NULL,
  UNIQUE KEY uq_submission (assignment_id, student_id),
  FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  message TEXT NOT NULL,
  posted_by INT NOT NULL,
  posted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (posted_by) REFERENCES users(id)
);
```

</details>

<details>
<summary><b><code>src/server.js</code></b></summary>

```javascript
require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/resources', require('./routes/resources'));
app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/announcements', require('./routes/announcements'));

// Catches errors from any route, so the server never crashes on a bad request.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`CampusConnect running on http://localhost:${PORT}`));
```

</details>

<details>
<summary><b><code>src/db.js</code></b></summary>

```javascript
require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'campusconnect',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
```

</details>

<details>
<summary><b><code>src/access.js</code></b></summary>

```javascript
const db = require('./db');

// Admins can access every course.
// Teachers can access only the courses they teach.
// Students can access only the courses they are enrolled in.
async function canAccessCourse(user, courseId) {
  if (user.role === 'admin') return true;

  if (user.role === 'teacher') {
    const [rows] = await db.execute(
      'SELECT id FROM courses WHERE id = ? AND teacher_id = ?', [courseId, user.id]
    );
    return rows.length > 0;
  }

  const [rows] = await db.execute(
    'SELECT id FROM enrollments WHERE course_id = ? AND student_id = ?', [courseId, user.id]
  );
  return rows.length > 0;
}

module.exports = canAccessCourse;
```

</details>

<details>
<summary><b><code>src/upload.js</code></b></summary>

```javascript
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const allowedExtensions = ['.pdf', '.docx', '.pptx'];

// Files with other extensions are skipped, so req.file stays undefined.
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    cb(null, allowedExtensions.includes(path.extname(file.originalname).toLowerCase()));
  }
});

module.exports = { upload, uploadDir };
```

</details>

<details>
<summary><b><code>src/seed.js</code></b></summary>

```javascript
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

(async () => {
  const email = process.env.ADMIN_EMAIL || 'admin@campus.local';
  const password = process.env.ADMIN_PASSWORD || 'Admin@123';

  const [rows] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
  if (rows.length) {
    console.log('Admin already exists:', email);
  } else {
    const hash = await bcrypt.hash(password, 10);
    await db.execute(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      ['Administrator', email, hash, 'admin']
    );
    console.log('Admin created:', email);
  }
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

</details>

<details>
<summary><b><code>src/middleware/auth.js</code></b></summary>

```javascript
const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Please log in first' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Session expired, please log in again' });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'You are not allowed to do this' });
    }
    next();
  };
}

module.exports = { requireAuth, requireRole };
```

</details>

<details>
<summary><b><code>src/routes/auth.js</code></b></summary>

```javascript
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();

// Public sign-up is only for students and teachers. Admins are created with the seed script.
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required' });
  }
  if (!['student', 'teacher'].includes(role)) {
    return res.status(400).json({ error: 'Role must be student or teacher' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    await db.execute(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name, email, hash, role]
    );
    res.status(201).json({ message: 'Account created' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'This email is already registered' });
    }
    throw err;
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);

  const user = rows[0];
  const valid = user && (await bcrypt.compare(password || '', user.password_hash));
  if (!valid) return res.status(401).json({ error: 'Wrong email or password' });

  const token = jwt.sign(
    { id: user.id, role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
  res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
});

module.exports = router;
```

</details>

<details>
<summary><b><code>src/routes/courses.js</code></b></summary>

```javascript
const express = require('express');
const db = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Admins see all courses, teachers see the courses they teach, students see their enrolled courses.
router.get('/', requireAuth, async (req, res) => {
  const { id, role } = req.user;
  let sql = `SELECT c.id, c.title, c.code, c.semester, c.teacher_id, u.name AS teacher_name
             FROM courses c LEFT JOIN users u ON u.id = c.teacher_id`;
  const params = [];

  if (role === 'student') {
    sql += ' JOIN enrollments e ON e.course_id = c.id AND e.student_id = ?';
    params.push(id);
  } else if (role === 'teacher') {
    sql += ' WHERE c.teacher_id = ?';
    params.push(id);
  }

  const [rows] = await db.execute(sql, params);
  res.json(rows);
});

router.post('/', requireAuth, requireRole('admin'), async (req, res) => {
  const { title, code, semester, teacher_id } = req.body;
  if (!title || !code || !semester) {
    return res.status(400).json({ error: 'Title, code and semester are required' });
  }
  await db.execute(
    'INSERT INTO courses (title, code, semester, teacher_id) VALUES (?, ?, ?, ?)',
    [title, code, semester, teacher_id || null]
  );
  res.status(201).json({ message: 'Course created' });
});

router.post('/:id/enroll', requireAuth, requireRole('admin'), async (req, res) => {
  const { student_id } = req.body;
  if (!student_id) return res.status(400).json({ error: 'student_id is required' });
  await db.execute(
    'INSERT IGNORE INTO enrollments (student_id, course_id) VALUES (?, ?)',
    [student_id, req.params.id]
  );
  res.status(201).json({ message: 'Student enrolled' });
});

module.exports = router;
```

</details>

<details>
<summary><b><code>src/routes/resources.js</code></b></summary>

```javascript
const express = require('express');
const path = require('path');
const db = require('../db');
const canAccessCourse = require('../access');
const { requireAuth, requireRole } = require('../middleware/auth');
const { upload, uploadDir } = require('../upload');

const router = express.Router();

router.get('/course/:courseId', requireAuth, async (req, res) => {
  if (!(await canAccessCourse(req.user, req.params.courseId))) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  const [rows] = await db.execute(
    'SELECT id, title, file_path, uploaded_at FROM resources WHERE course_id = ? ORDER BY uploaded_at DESC',
    [req.params.courseId]
  );
  res.json(rows);
});

router.post('/course/:courseId', requireAuth, requireRole('teacher', 'admin'),
  upload.single('file'), async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'Upload a .pdf, .docx or .pptx file under 10 MB' });
    if (!req.body.title) return res.status(400).json({ error: 'Title is required' });
    if (!(await canAccessCourse(req.user, req.params.courseId))) {
      return res.status(403).json({ error: 'This is not your course' });
    }
    await db.execute(
      'INSERT INTO resources (course_id, title, file_path, uploaded_by) VALUES (?, ?, ?, ?)',
      [req.params.courseId, req.body.title, req.file.filename, req.user.id]
    );
    res.status(201).json({ message: 'Resource uploaded' });
  });

router.get('/:id/download', requireAuth, async (req, res) => {
  const [rows] = await db.execute('SELECT course_id, file_path FROM resources WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'File not found' });
  if (!(await canAccessCourse(req.user, rows[0].course_id))) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  res.download(path.join(uploadDir, rows[0].file_path));
});

module.exports = router;
```

</details>

<details>
<summary><b><code>src/routes/announcements.js</code></b></summary>

```javascript
const express = require('express');
const db = require('../db');
const canAccessCourse = require('../access');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/course/:courseId', requireAuth, async (req, res) => {
  if (!(await canAccessCourse(req.user, req.params.courseId))) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  const [rows] = await db.execute(
    `SELECT a.message, a.posted_at, u.name AS posted_by
     FROM announcements a JOIN users u ON u.id = a.posted_by
     WHERE a.course_id = ? ORDER BY a.posted_at DESC`,
    [req.params.courseId]
  );
  res.json(rows);
});

router.post('/', requireAuth, requireRole('teacher', 'admin'), async (req, res) => {
  const { course_id, message } = req.body;
  if (!course_id || !message) return res.status(400).json({ error: 'course_id and message are required' });
  if (!(await canAccessCourse(req.user, course_id))) {
    return res.status(403).json({ error: 'This is not your course' });
  }
  await db.execute(
    'INSERT INTO announcements (course_id, message, posted_by) VALUES (?, ?, ?)',
    [course_id, message, req.user.id]
  );
  res.status(201).json({ message: 'Announcement posted' });
});

module.exports = router;
```

</details>

<details>
<summary><b><code>src/routes/assignments.js</code></b></summary>

```javascript
const express = require('express');
const path = require('path');
const db = require('../db');
const canAccessCourse = require('../access');
const { requireAuth, requireRole } = require('../middleware/auth');
const { upload, uploadDir } = require('../upload');

const router = express.Router();

router.get('/course/:courseId', requireAuth, async (req, res) => {
  if (!(await canAccessCourse(req.user, req.params.courseId))) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  const [rows] = await db.execute(
    'SELECT id, title, description, deadline, total_marks FROM assignments WHERE course_id = ? ORDER BY deadline',
    [req.params.courseId]
  );
  res.json(rows);
});

router.post('/', requireAuth, requireRole('teacher', 'admin'), async (req, res) => {
  const { course_id, title, description, deadline, total_marks } = req.body;
  if (!course_id || !title || !deadline) {
    return res.status(400).json({ error: 'Course, title and deadline are required' });
  }
  if (!(await canAccessCourse(req.user, course_id))) {
    return res.status(403).json({ error: 'This is not your course' });
  }
  await db.execute(
    'INSERT INTO assignments (course_id, title, description, deadline, total_marks) VALUES (?, ?, ?, ?, ?)',
    [course_id, title, description || '', new Date(deadline), total_marks || 100]
  );
  res.status(201).json({ message: 'Assignment created' });
});

// Students submit a file. A new submission before the deadline replaces the old one.
router.post('/:id/submit', requireAuth, requireRole('student'), upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Upload a .pdf, .docx or .pptx file under 10 MB' });

  const [rows] = await db.execute('SELECT course_id, deadline FROM assignments WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Assignment not found' });
  if (!(await canAccessCourse(req.user, rows[0].course_id))) {
    return res.status(403).json({ error: 'You are not enrolled in this course' });
  }
  if (new Date() > new Date(rows[0].deadline)) {
    return res.status(403).json({ error: 'The deadline has passed' });
  }

  await db.execute(
    `INSERT INTO submissions (assignment_id, student_id, file_path) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE file_path = VALUES(file_path), submitted_at = CURRENT_TIMESTAMP, marks = NULL`,
    [req.params.id, req.user.id, req.file.filename]
  );
  res.status(201).json({ message: 'Assignment submitted' });
});

router.get('/:id/submissions', requireAuth, requireRole('teacher', 'admin'), async (req, res) => {
  const [rows] = await db.execute('SELECT course_id FROM assignments WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Assignment not found' });
  if (!(await canAccessCourse(req.user, rows[0].course_id))) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  const [subs] = await db.execute(
    `SELECT s.id, s.file_path, s.marks, s.submitted_at, u.name AS student_name
     FROM submissions s JOIN users u ON u.id = s.student_id
     WHERE s.assignment_id = ?`,
    [req.params.id]
  );
  res.json(subs);
});

// The student who submitted, or a teacher or admin of that course, can download a submission.
router.get('/submissions/:id/download', requireAuth, async (req, res) => {
  const [rows] = await db.execute(
    `SELECT s.file_path, s.student_id, a.course_id
     FROM submissions s JOIN assignments a ON a.id = s.assignment_id WHERE s.id = ?`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Submission not found' });

  const sub = rows[0];
  const isOwner = req.user.id === sub.student_id;
  const isStaff = ['teacher', 'admin'].includes(req.user.role) && (await canAccessCourse(req.user, sub.course_id));
  if (!isOwner && !isStaff) return res.status(403).json({ error: 'Not allowed' });

  res.download(path.join(uploadDir, sub.file_path));
});

router.put('/submissions/:id/grade', requireAuth, requireRole('teacher', 'admin'), async (req, res) => {
  const { marks } = req.body;
  const [rows] = await db.execute(
    `SELECT a.course_id, a.total_marks
     FROM submissions s JOIN assignments a ON a.id = s.assignment_id WHERE s.id = ?`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Submission not found' });
  if (!(await canAccessCourse(req.user, rows[0].course_id))) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  if (typeof marks !== 'number' || marks < 0 || marks > rows[0].total_marks) {
    return res.status(400).json({ error: `Marks must be between 0 and ${rows[0].total_marks}` });
  }
  await db.execute('UPDATE submissions SET marks = ? WHERE id = ?', [marks, req.params.id]);
  res.json({ message: 'Graded' });
});

module.exports = router;
```

</details>

<details>
<summary><b><code>public/index.html</code></b></summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CampusConnect</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>CampusConnect</h1>
    <div id="session" class="hidden">
      <span id="who"></span>
      <button onclick="logout()">Logout</button>
    </div>
  </header>

  <main>
    <p id="msg"></p>

    <section id="authView" class="grid">
      <div class="card">
        <h2>Login</h2>
        <form onsubmit="login(event)">
          <input id="loginEmail" type="email" placeholder="Email" required>
          <input id="loginPass" type="password" placeholder="Password" required>
          <button type="submit">Login</button>
        </form>
      </div>
      <div class="card">
        <h2>Register</h2>
        <form onsubmit="register(event)">
          <input id="regName" placeholder="Full name" required>
          <input id="regEmail" type="email" placeholder="Email" required>
          <input id="regPass" type="password" placeholder="Password" required>
          <select id="regRole">
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
          <button type="submit">Create account</button>
        </form>
      </div>
    </section>

    <section id="dashView" class="hidden">
      <div class="grid">
        <div class="card adminOnly hidden">
          <h2>Admin: Create Course</h2>
          <form onsubmit="createCourse(event)">
            <input id="cTitle" placeholder="Course title" required>
            <input id="cCode" placeholder="Course code" required>
            <input id="cSem" placeholder="Semester (e.g. Fall 2026)" required>
            <input id="cTeacher" type="number" placeholder="Teacher user ID (optional)">
            <button type="submit">Create</button>
          </form>
          <h2>Admin: Enroll Student</h2>
          <form onsubmit="enrollStudent(event)">
            <input id="eCourse" type="number" placeholder="Course ID" required>
            <input id="eStudent" type="number" placeholder="Student user ID" required>
            <button type="submit">Enroll</button>
          </form>
        </div>

        <div class="card">
          <h2>My Courses</h2>
          <ul id="courseList"></ul>
        </div>
      </div>

      <div id="courseArea" class="card hidden">
        <h2 id="courseTitle"></h2>

        <h3>Resources</h3>
        <ul id="resourceList"></ul>

        <h3>Assignments</h3>
        <ul id="assignmentList"></ul>

        <h3>Submissions</h3>
        <ul id="submissionList"></ul>

        <h3>Announcements</h3>
        <ul id="announcementList"></ul>

        <div class="teacherOnly hidden">
          <h3>Upload Resource</h3>
          <form onsubmit="uploadResource(event)">
            <input id="rTitle" placeholder="Title" required>
            <input id="rFile" type="file" accept=".pdf,.docx,.pptx" required>
            <button type="submit">Upload</button>
          </form>

          <h3>New Assignment</h3>
          <form onsubmit="createAssignment(event)">
            <input id="aTitle" placeholder="Title" required>
            <textarea id="aDesc" placeholder="Description"></textarea>
            <input id="aDeadline" type="datetime-local" required>
            <input id="aMarks" type="number" placeholder="Total marks (default 100)">
            <button type="submit">Create</button>
          </form>

          <h3>Post Announcement</h3>
          <form onsubmit="postAnnouncement(event)">
            <textarea id="annText" placeholder="Message" required></textarea>
            <button type="submit">Post</button>
          </form>
        </div>
      </div>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

</details>

<details>
<summary><b><code>public/style.css</code></b></summary>

```css
body { font-family: Arial, sans-serif; margin: 0; background: #f4f6fb; color: #1f2937; }
header { background: #1e3a8a; color: #fff; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; }
header h1 { margin: 0; font-size: 22px; }
main { padding: 24px; max-width: 1100px; margin: auto; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
.card { background: #fff; border-radius: 10px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); margin-bottom: 20px; }
input, select, textarea { display: block; width: 100%; padding: 10px; margin: 8px 0; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box; }
button { background: #2563eb; color: #fff; border: 0; padding: 10px 16px; border-radius: 6px; cursor: pointer; margin-top: 4px; }
button:hover { background: #1d4ed8; }
li { margin: 10px 0; }
a { color: #2563eb; }
#msg.ok { color: #15803d; }
#msg.err { color: #b91c1c; }
.hidden { display: none !important; }
```

</details>

<details>
<summary><b><code>public/app.js</code></b></summary>

```javascript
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
```

</details>

---

<p align="center">Fall 2026 Semester Project | CampusConnect</p>
