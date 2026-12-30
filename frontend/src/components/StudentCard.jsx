import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

import api from "../services/api";
import "../css/StudentCard.css";
import "../css/EditStudent.css";
import "../css/Modal.css";
function StudentCard() {


  const [students, setStudents] = useState([]);

  const [editingStudent, setEditingStudent] = useState(null);

  const [editImage, setEditImage] = useState(null);

const [viewImage, setViewImage] = useState(null);
  const [search, setSearch] = useState("");

  const [searchBy, setSearchBy] = useState("all");


  const user = JSON.parse(localStorage.getItem("user"));



  const fetchStudents = async () => {

    try {

      const res = await api.get("/students", {

        params: {

          search,

          searchBy

        }

      });


      setStudents(res.data);


    } catch (error) {

      console.log(error);

    }

  };




  useEffect(() => {

    fetchStudents();

  }, [search, searchBy]);





  const deleteStudent = async (id) => {


    if (!window.confirm("Delete this student?"))

      return;



    try {


      await api.delete(`/students/${id}`);


      fetchStudents();



    } catch (error) {


      alert(
        error.response?.data?.message ||
        "Delete failed"
      );


    }

  };







  const updateStudent = async () => {


    try {


      const formData = new FormData();


      formData.append(
        "studentName",
        editingStudent.studentName
      );


      formData.append(
        "age",
        editingStudent.age
      );


      formData.append(
        "department",
        editingStudent.department
      );


      formData.append(
        "email",
        editingStudent.email
      );


      formData.append(
        "skills",
        editingStudent.skills
      );



      if (editImage) {

        formData.append(
          "image",
          editImage
        );

      }




      await api.put(
        `/students/${editingStudent._id}`,
        formData
      );



      alert("Student updated");


      setEditingStudent(null);

      setEditImage(null);


      fetchStudents();



    } catch (error) {


      alert(
        error.response?.data?.message ||
        "Update failed"
      );


    }

  };








  return (

    <div className="student-list">


      <div className="filter-box">


        <input

          type="text"

          placeholder="Search students..."

          value={search}

          onChange={(e)=>setSearch(e.target.value)}

        />



        <select

          value={searchBy}

          onChange={(e)=>setSearchBy(e.target.value)}

        >

          <option value="all">All</option>

          <option value="studentName">Name</option>

          <option value="email">Email</option>

          <option value="department">Department</option>

          <option value="skills">Skills</option>

          <option value="age">Age</option>


        </select>


      </div>





{editingStudent && (

  <div className="modal-overlay">


    <div className="edit-student-modal">


      <button

        className="close-modal"

        onClick={() => {

          setEditingStudent(null);

          setEditImage(null);

        }}

      >

        ✕

      </button>




      <h2 className="edit-title">
        Edit Student
      </h2>





      <input

        className="edit-input"

        value={editingStudent.studentName}

        onChange={(e)=>

          setEditingStudent({

            ...editingStudent,

            studentName:e.target.value

          })

        }

      />





      <input

        className="edit-input"

        type="number"

        value={editingStudent.age}

        onChange={(e)=>

          setEditingStudent({

            ...editingStudent,

            age:e.target.value

          })

        }

      />





      <input

        className="edit-input"

        value={editingStudent.department}

        onChange={(e)=>

          setEditingStudent({

            ...editingStudent,

            department:e.target.value

          })

        }

      />





      <input

        className="edit-input"

        value={editingStudent.email}

        onChange={(e)=>

          setEditingStudent({

            ...editingStudent,

            email:e.target.value

          })

        }

      />





      <input

        className="edit-input"

        value={editingStudent.skills || ""}

        onChange={(e)=>

          setEditingStudent({

            ...editingStudent,

            skills:e.target.value

          })

        }

      />





      <input

        className="edit-input"

        type="file"

        accept="image/*"

        onChange={(e)=>

          setEditImage(e.target.files[0])

        }

      />






      <button

        className="edit-save-btn"

        onClick={updateStudent}

      >

        Save

      </button>





      <button

        className="edit-cancel-btn"

        onClick={() => {

          setEditingStudent(null);

          setEditImage(null);

        }}

      >

        Cancel

      </button>



    </div>


  </div>

)}








      {
        students.length === 0 ? (

          <p>No students found</p>


        ) : (


          students.map((student)=>(


            <div

              className="student-card"

              key={student._id}

            >


              <img

  src={
    student.image ||
    "https://via.placeholder.com/100"
  }

  alt={student.studentName}

  className="student-image"

  onClick={() => setViewImage(
    student.image ||
    "https://via.placeholder.com/100"
  )}

/>



              <h3>
                {student.studentName}
              </h3>



              <p>
                Age: {student.age}
              </p>



              <p>
                Department: {student.department}
              </p>



              <p>
                Email: {student.email}
              </p>



              <p>
                Skills: {student.skills}
              </p>



              <p>
                Managed BY: {student.owner?.name}
              </p>






              {
                student.owner?._id === user?.id && (


                  <div className="actions">


                    <button

                      className="edit-btn"

                      onClick={() => {

                        setEditingStudent(student);

                        setEditImage(null);

                      }}

                    >

                      <FaEdit />

                      Edit

                    </button>





                    <button

                      className="delete-btn"

                      onClick={() =>
                        deleteStudent(student._id)
                      }

                    >

                      <FaTrash />

                      Delete

                    </button>



                  </div>


                )
              }





            </div>


          ))

        )
      }



{viewImage && (

  <div

    className="image-modal"

    onClick={() => setViewImage(null)}

  >


    <div

      className="image-box"

      onClick={(e)=>e.stopPropagation()}

    >


      <button

        className="close-image"

        onClick={() => setViewImage(null)}

      >

        ×

      </button>



      <img

        src={viewImage}

        alt="Student Preview"

        className="large-profile-image"

      />


    </div>


  </div>

)}

    </div>

  );

}


export default StudentCard;