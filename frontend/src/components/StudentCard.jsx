import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

import api from "../services/api";
import "../css/StudentCard.css";


function StudentCard() {


  const [students, setStudents] = useState([]);

  const [editingStudent, setEditingStudent] = useState(null);


  const user = JSON.parse(localStorage.getItem("user"));



  const fetchStudents = async () => {

    try {

      const res = await api.get("/students");

      setStudents(res.data);


    } catch (error) {

      console.log(error);

    }

  };



  useEffect(() => {

    fetchStudents();

  }, []);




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


      await api.put(
        `/students/${editingStudent._id}`,
        {
          studentName: editingStudent.studentName,
          age: editingStudent.age,
          department: editingStudent.department,
          email: editingStudent.email,
          skills: editingStudent.skills,
        }
      );


      alert("Student updated");


      setEditingStudent(null);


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



      {editingStudent && (

        <div className="edit-box">

          <h3>Edit Student</h3>


          <input
            value={editingStudent.studentName}
            onChange={(e)=>
              setEditingStudent({
                ...editingStudent,
                studentName:e.target.value
              })
            }
          />


          <input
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
            value={editingStudent.department}
            onChange={(e)=>
              setEditingStudent({
                ...editingStudent,
                department:e.target.value
              })
            }
          />


          <input
            value={editingStudent.email}
            onChange={(e)=>
              setEditingStudent({
                ...editingStudent,
                email:e.target.value
              })
            }
          />


          <input
            value={editingStudent.skills || ""}
            onChange={(e)=>
              setEditingStudent({
                ...editingStudent,
                skills:e.target.value
              })
            }
          />



          <button onClick={updateStudent}>
            Save
          </button>


          <button
            onClick={() => setEditingStudent(null)}
          >
            Cancel
          </button>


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
                Created by: {student.owner?.name}
              </p>




              {
                student.owner?._id === user?.id && (


                  <div className="actions">


                    <button
                      className="edit-btn"
                      onClick={() =>
                        setEditingStudent(student)
                      }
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



    </div>

  );

}


export default StudentCard;