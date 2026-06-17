const Course = require('../models/Course');

// @desc    Add a new course
// @route   POST /courses
// @access  Protected
const addCourse = async (req, res) => {
  try {
    const { title, courseCode, description, credits, instructor, maxStudents } = req.body;

    const existingCourse = await Course.findOne({ courseCode: courseCode.toUpperCase() });

    if (existingCourse) {
      return res.status(400).json({ message: 'Course with this course code already exists' });
    }

    const course = await Course.create({ title, courseCode, description, credits, instructor, maxStudents });

    res.status(201).json({ message: 'Course added successfully', data: course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all courses
// @route   GET /courses
// @access  Protected
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json({ count: courses.length, data: courses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single course by ID
// @route   GET /courses/:id
// @access  Protected
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.status(200).json({ data: course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a course
// @route   PUT /courses/:id
// @access  Protected
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.status(200).json({ message: 'Course updated successfully', data: course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a course
// @route   DELETE /courses/:id
// @access  Protected
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.status(200).json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addCourse, getCourses, getCourseById, updateCourse, deleteCourse };
