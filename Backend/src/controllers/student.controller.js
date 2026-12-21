const db = require('../config/db');

const COLUMNS = 'id, name, email, phone, department, year_of_study, status, created_at';

const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};



const getStudents = async (req, res) => {
  const { search, department, status } = req.query;
  const conditions = [];
  const params = [];

  if (search && search.trim()) {
    conditions.push('name LIKE ?');
    params.push(`%${search.trim()}%`);
  }
  if (department && department !== 'All') {
    conditions.push('department = ?');
    params.push(department);
  }
  if (status && status !== 'All') {
    conditions.push('status = ?');
    params.push(status);
  }
  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const [students] = await db.query(
    `SELECT ${COLUMNS} FROM students ${where} ORDER BY id DESC`,
    params
  );

  res.status(200).json({ success: true, count: students.length, data: students });
};




const getStats = async (req, res) => {
  const [[totals]] = await db.query(
    `SELECT COUNT(*) AS total,
            COALESCE(SUM(status = 'Active'), 0) AS active,
            COALESCE(SUM(status = 'Inactive'), 0) AS inactive
     FROM students`
  );
  const [departments] = await db.query(
    `SELECT department, COUNT(*) AS count
     FROM students
     GROUP BY department
     ORDER BY count DESC, department ASC`
  );

  res.status(200).json({
    success: true,
    data: {
      total: Number(totals.total),
      active: Number(totals.active),
      inactive: Number(totals.inactive),
      departments: departments.map((d) => ({ department: d.department, count: Number(d.count) }))
    }
  });
};



const getStudentById = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: 'Invalid student id' });

  const [students] = await db.query(`SELECT ${COLUMNS} FROM students WHERE id = ?`, [id]);
  if (students.length === 0) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }
  res.status(200).json({ success: true, data: students[0] });
};



const createStudent = async (req, res) => {
  const { name, email, phone, department, year_of_study, status } = req.student;

  const [result] = await db.query(
    `INSERT INTO students (name, email, phone, department, year_of_study, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, email, phone, department, year_of_study, status]
  );
  const [students] = await db.query(`SELECT ${COLUMNS} FROM students WHERE id = ?`, [result.insertId]);

  res.status(201).json({ success: true, message: 'Student added successfully', data: students[0] });
};



const updateStudent = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: 'Invalid student id' });

  const { name, email, phone, department, year_of_study, status } = req.student;

  const [result] = await db.query(
    `UPDATE students
     SET name = ?, email = ?, phone = ?, department = ?, year_of_study = ?, status = ?
     WHERE id = ?`,
    [name, email, phone, department, year_of_study, status, id]
  );
  if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  const [students] = await db.query(`SELECT ${COLUMNS} FROM students WHERE id = ?`, [id]);
  res.status(200).json({ success: true, message: 'Student updated successfully', data: students[0] });
};



const deleteStudent = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: 'Invalid student id' });

  const [result] = await db.query('DELETE FROM students WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }
  res.status(200).json({ success: true, message: 'Student deleted successfully' });
};
module.exports = { getStudents, getStats, getStudentById, createStudent, updateStudent, deleteStudent };