const express = require('express');
const router = express.Router();
const {
  addCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require('../controllers/courseController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, addCourse).get(protect, getCourses);
router.route('/:id').get(protect, getCourseById).put(protect, updateCourse).delete(protect, deleteCourse);

module.exports = router;
