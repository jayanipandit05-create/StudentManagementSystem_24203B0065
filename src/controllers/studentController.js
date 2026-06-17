const Student = require('../models/Student');

// @desc    Add a new student
// @route   POST /students
// @access  Protected
const addStudent = async (req, res) => {
  try {
    const { name, email, rollNumber, phone, address, dateOfBirth } = req.body;

    const existingStudent = await Student.findOne({
      $or: [{ email }, { rollNumber }],
    });

    if (existingStudent) {
      return res.status(400).json({ message: 'Student with this email or roll number already exists' });
    }

    const student = await Student.create({ name, email, rollNumber, phone, address, dateOfBirth });

    res.status(201).json({ message: 'Student added successfully', data: student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all students
// @route   GET /students
// @access  Protected
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('enrolledCourses', 'title courseCode');
    res.status(200).json({ count: students.length, data: students });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single student by ID
// @route   GET /students/:id
// @access  Protected
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('enrolledCourses', 'title courseCode credits');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ data: student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a student
// @route   PUT /students/:id
// @access  Protected
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student updated successfully', data: student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a student
// @route   DELETE /students/:id
// @access  Protected
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addStudent, getStudents, getStudentById, updateStudent, deleteStudent };
