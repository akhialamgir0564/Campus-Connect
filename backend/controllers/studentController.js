
const Student = require("../models/Student");

// Get Logged-in Student Profile
exports.getMyProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id)
      .select("-password");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      student,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Student Profile
exports.updateMyProfile = async (req, res) => {
  try {
    const { name, studentId, department, semester, bio } = req.body;

    const student = await Student.findById(req.user.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    if (name !== undefined) student.name = name;
    if (studentId !== undefined) student.studentId = studentId;
    if (department !== undefined) student.department = department;
    if (semester !== undefined) student.semester = semester;
    if (bio !== undefined) student.bio = bio;

    await student.save();

    const updatedStudent = await Student.findById(req.user.id)
      .select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      student: updatedStudent,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
