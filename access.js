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
