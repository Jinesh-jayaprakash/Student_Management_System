const express = require('express');
const router = express.Router();

const {
  getStudents, getStats, getStudentById, createStudent, updateStudent, deleteStudent
} = require('../controllers/student.controller');
const validateStudent = require('../middleware/validateStudent');

router.get('/', getStudents);
router.get('/stats', getStats);          // must stay above '/:id'
router.get('/:id', getStudentById);
router.post('/', validateStudent, createStudent);
router.put('/:id', validateStudent, updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;