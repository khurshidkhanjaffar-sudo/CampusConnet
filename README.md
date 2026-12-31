# CampusConnect: Student Resource Management System

Fall 2026 Semester Project

## Group Details

**Group Name:** CampusConnect

**Group Size:** 2

| S.No | Student Name | Roll Number | Email |
|------|--------------|-------------|-------|
| 1 | Khursheed Mehmood Khan | S26BARIN1M01208 | khurshidkhanjaffar@gmail.com |
| 2 | Muhammad Irfan | S26BARIN1M01200 | irfankhankhetran1122@gmail.com |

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

- **Admin:** creates courses, assigns teachers and students, manages accounts.
- **Teacher:** uploads resources, creates assignments and announcements, views submissions.
- **Student:** views enrolled courses, downloads resources, submits assignments, sees deadlines.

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

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js with Express
- **Database:** MySQL
- **Authentication:** JWT or express-session with bcrypt
- **File storage:** local uploads folder, served through an Express route with access checks
- **Version control:** Git and GitHub

## 8. System Architecture

Three-tier architecture:

- **Presentation layer:** browser pages (HTML, CSS, JS) for each role.
- **Application layer:** Express server with routes (auth, courses, resources, assignments, announcements), middleware (authentication and role checks), and controllers.
- **Data layer:** MySQL database and the uploads folder.

**Request flow:** The browser sends a request to an Express route. Middleware verifies the session and role. The controller runs a query on MySQL, and the result is returned as JSON or a rendered page.

## 9. Database Design

Main tables:

- **users** (id, name, email, password_hash, role, created_at)
- **courses** (id, title, code, semester, teacher_id)
- **enrollments** (id, student_id, course_id), with unique (student_id, course_id)
- **resources** (id, course_id, title, file_path, uploaded_by, uploaded_at)
- **assignments** (id, course_id, title, description, deadline, total_marks)
- **submissions** (id, assignment_id, student_id, file_path, submitted_at, marks), with unique (assignment_id, student_id)
- **announcements** (id, course_id, message, posted_by, posted_at)

**Relationships:** one teacher teaches many courses; many students join many courses through enrollments; one course has many resources, assignments, and announcements; one assignment has many submissions.

## 10. Main Modules and Workflow

- **Login module:** user enters email and password, server checks the hash, creates a session, and redirects by role.
- **Course module:** admin creates a course, assigns a teacher, and enrolls students.
- **Resource module:** teacher uploads a file, metadata is saved in the resources table, and students download it after an access check.
- **Assignment module:** teacher creates an assignment, students upload submissions before the deadline, and the teacher grades them.
- **Calendar module:** queries assignments from enrolled courses with deadlines in the next 30 days.
- **Announcement module:** teacher posts a message, and all enrolled students see it on the course page.

## 11. Testing Plan

- **Unit tests:** password hashing, deadline check, file type validation.
- **Integration tests:** login flow, enrollment, upload and download, and rejection of submissions after the deadline.
- **User acceptance:** one teacher and two students test the full workflow.
- **Key test cases:** valid login, wrong password, student accessing a teacher-only route (must be blocked), and upload of an unsupported file type (must be rejected).

## 12. Limitations

- Files are stored locally, not in cloud storage.
- There are no real-time notifications; students must refresh to see new items.
- Plagiarism checking is not included.

## 13. Future Enhancements

- Email or push notifications for new assignments.
- Cloud storage for files.
- Online quizzes.
- Mobile application.

## 14. Conclusion

CampusConnect replaces scattered academic communication with one organized, secure, and searchable platform. The project applies database design, web development, authentication, and access control learned during the semester.
