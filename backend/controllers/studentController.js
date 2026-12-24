const Student = require("../models/Student");

const imagekit = require("../config/imagekit");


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


    let imageUrl = "";
    let imageFileId = "";


    if (req.file) {


      const uploadedImage = await imagekit.upload({

        file: req.file.buffer,

        fileName: `${Date.now()}-${req.file.originalname}`,

        folder: "/student-management",

      });


      imageUrl = uploadedImage.url;

      imageFileId = uploadedImage.fileId;


    }



    const student = await Student.create({

      studentName,

      age,

      department,

      email,

      skills,

      image: imageUrl,

      imageFileId: imageFileId,

      owner: req.user.id,

    });



    res.status(201).json({

      message: "Student added successfully",

      student,

    });



  } catch (error) {


    console.error(error);


    res.status(500).json({

      message: error.message,

    });


  }

};




// ==========================
// Get All Students + Search + Filters
// ==========================
const getStudents = async (req, res) => {

  try {


    const {
      search,
      searchBy
    } = req.query;



    let filter = {};



    if (search) {


      const value = search.trim();



      switch(searchBy) {


        case "studentName":

          filter.studentName = {
            $regex: value,
            $options: "i"
          };

          break;



        case "email":

          filter.email = {
            $regex: value,
            $options: "i"
          };

          break;



        case "department":

          filter.department = {
            $regex: value,
            $options: "i"
          };

          break;



        case "skills":

          filter.skills = {
            $regex: value,
            $options: "i"
          };

          break;



        case "age":

          filter.age = Number(value);

          break;



        default:

          filter.$or = [

            {
              studentName: {
                $regex: value,
                $options: "i"
              }
            },

            {
              email: {
                $regex: value,
                $options: "i"
              }
            },

            {
              department: {
                $regex: value,
                $options: "i"
              }
            },

            {
              skills: {
                $regex: value,
                $options: "i"
              }
            }

          ];

      }

    }



    const students = await Student.find(filter)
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




    // Replace Image If New Image Uploaded

    if (req.file) {


      if (student.imageFileId) {


        await imagekit.deleteFile(student.imageFileId);


      }



      const uploadedImage = await imagekit.upload({

        file: req.file.buffer,

        fileName: `${Date.now()}-${req.file.originalname}`,

        folder: "/student-management",

      });



      student.image = uploadedImage.url;

      student.imageFileId = uploadedImage.fileId;


    }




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

      message: error.message,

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



    if (student.owner.toString() !== req.user.id) {


      return res.status(403).json({

        message: "You are not authorized to delete this student",

      });


    }



    // Delete ImageKit Image

    if (student.imageFileId) {

      await imagekit.deleteFile(student.imageFileId);

    }



    await student.deleteOne();



    res.status(200).json({

      message: "Student deleted successfully",

    });



  } catch (error) {


    console.error(error);


    res.status(500).json({

      message: error.message,

    });


  }

};





module.exports = {

  addStudent,

  getStudents,

  updateStudent,

  deleteStudent,

};