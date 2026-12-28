import { useState } from "react";

import api from "../services/api";
import "../css/StudentForm.css";


function StudentForm({ closeForm }) {


  const [form, setForm] = useState({

    studentName: "",

    age: "",

    department: "",

    email: "",

    skills: "",

  });



  const [image, setImage] = useState(null);


  const [loading, setLoading] = useState(false);




  const handleChange = (e) => {


    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });


  };




  const handleSubmit = async (e) => {


    e.preventDefault();



    try {


      setLoading(true);



      const formData = new FormData();



      formData.append(
        "studentName",
        form.studentName
      );


      formData.append(
        "age",
        form.age
      );


      formData.append(
        "department",
        form.department
      );


      formData.append(
        "email",
        form.email
      );


      formData.append(
        "skills",
        form.skills
      );



      if (image) {

        formData.append(
          "image",
          image
        );

      }




      await api.post(

        "/students",

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }

      );




      alert("Student added successfully!");




      setForm({

        studentName: "",

        age: "",

        department: "",

        email: "",

        skills: "",

      });



      setImage(null);



      if (closeForm) {

        closeForm();

      }




    } catch (error) {


      alert(

        error.response?.data?.message ||

        "Failed to add student"

      );


    } finally {


      setLoading(false);


    }


  };




  return (

    <div className="student-form">


      <h2>Add Student</h2>



      <form onSubmit={handleSubmit}>



        <input

          type="text"

          name="studentName"

          placeholder="Student Name"

          value={form.studentName}

          onChange={handleChange}

          required

        />




        <input

          type="number"

          name="age"

          placeholder="Age"

          value={form.age}

          onChange={handleChange}

          required

        />




        <input

          type="text"

          name="department"

          placeholder="Department"

          value={form.department}

          onChange={handleChange}

          required

        />




        <input

          type="email"

          name="email"

          placeholder="Email"

          value={form.email}

          onChange={handleChange}

          required

        />




        <input

          type="text"

          name="skills"

          placeholder="Skills (React, Node, Python)"

          value={form.skills}

          onChange={handleChange}

          required

        />





        <input

          type="file"

          accept="image/*"

          onChange={(e) => setImage(e.target.files[0])}

        />





        <button type="submit">


          {loading ? "Adding..." : "Add Student"}


        </button>




      </form>



    </div>


  );


}


export default StudentForm;