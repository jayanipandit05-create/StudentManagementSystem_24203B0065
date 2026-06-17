const express = require('express');
const router = express.Router();
const {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, addStudent).get(protect, getStudents);
router.route('/:id').get(protect, getStudentById).put(protect, updateStudent).delete(protect, deleteStudent);

module.exports = router;
