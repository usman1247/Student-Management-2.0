const Student = require("../models/Student");


// ==========================
// Add Student
// ==========================
const addStudent = async (req, res) => {

  try {

    const {
      studentName,
      age,
      department,
      email,
      skills
    } = req.body;


    if (!studentName || !age || !department || !email || !skills) {

      return res.status(400).json({
        message: "Please fill in all fields",
      });

    }


    const student = await Student.create({

      studentName,
      age,
      department,
      email,
      skills,

      owner: req.user.id,

    });


    res.status(201).json({

      message: "Student added successfully",

      student,

    });



  } catch (error) {

    console.error(error);


    res.status(500).json({

      message: "Server Error",

    });

  }

};




// ==========================
// Get All Students
// ==========================
const getStudents = async (req, res) => {

  try {


    const students = await Student.find()
      .populate(
        "owner",
        "name email"
      );


    res.status(200).json(students);



  } catch (error) {


    console.error(error);


    res.status(500).json({

      message: "Server Error",

    });


  }

};




// ==========================
// Update Student
// ==========================
const updateStudent = async (req, res) => {


  try {


    const student = await Student.findById(req.params.id);



    if (!student) {

      return res.status(404).json({

        message: "Student not found",

      });

    }



    // Only owner can update

    if (student.owner.toString() !== req.user.id) {


      return res.status(403).json({

        message: "You are not authorized to update this student",

      });


    }



    const {
      studentName,
      age,
      department,
      email,
      skills
    } = req.body;



    student.studentName = studentName;

    student.age = age;

    student.department = department;

    student.email = email;

    student.skills = skills;



    await student.save();



    res.status(200).json({

      message: "Student updated successfully",

      student,

    });



  } catch (error) {


    console.error(error);


    res.status(500).json({

      message: "Server Error",

    });


  }

};





// ==========================
// Delete Student
// ==========================
const deleteStudent = async (req, res) => {


  try {


    const student = await Student.findById(req.params.id);



    if (!student) {


      return res.status(404).json({

        message: "Student not found",

      });


    }




    // Only owner can delete

    if (student.owner.toString() !== req.user.id) {


      return res.status(403).json({

        message: "You are not authorized to delete this student",

      });


    }



    await student.deleteOne();



    res.status(200).json({

      message: "Student deleted successfully",

    });



  } catch (error) {


    console.error(error);


    res.status(500).json({

      message: "Server Error",

    });


  }

};





module.exports = {

  addStudent,

  getStudents,

  updateStudent,

  deleteStudent,

};