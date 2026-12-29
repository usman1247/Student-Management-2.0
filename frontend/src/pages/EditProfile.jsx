import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

import api from "../services/api";
import "../css/EditProfile.css";


function EditProfile() {


  const navigate = useNavigate();


  const user = JSON.parse(
    localStorage.getItem("user")
  );



  const [form, setForm] = useState({

    name: user?.name || "",

    email: user?.email || "",

    password: "",

  });



  const [image, setImage] = useState(null);



  const [preview, setPreview] = useState(
    user?.profileImage || ""
  );



  const [loading, setLoading] = useState(false);





  const handleChange = (e) => {


    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });


  };






  const handleImage = (e) => {


    const file = e.target.files[0];


    if(file){

      setImage(file);

      setPreview(
        URL.createObjectURL(file)
      );

    }


  };






  const handleSubmit = async (e) => {


    e.preventDefault();


    try {


      setLoading(true);



      const formData = new FormData();



      formData.append(
        "name",
        form.name
      );



      formData.append(
        "email",
        form.email
      );



      if(form.password){

        formData.append(
          "password",
          form.password
        );

      }





      if(image){

        formData.append(
          "image",
          image
        );

      }





      const res = await api.put(

        "/auth/profile",

        formData,

        {

          headers:{

            "Content-Type":
            "multipart/form-data"

          }

        }

      );





      localStorage.setItem(

        "user",

        JSON.stringify(
          res.data.user
        )

      );





      alert(
        "Profile updated successfully"
      );



      navigate("/dashboard");





    } catch(error){


      alert(

        error.response?.data?.message ||

        "Update failed"

      );


    } finally {


      setLoading(false);


    }


  };






  return (

    <div className="edit-profile-container">


      <div className="edit-profile-card">



        <h1>
          Edit Profile
        </h1>



        <p>
          Update your account information
        </p>





        <form onSubmit={handleSubmit}>


          <div className="profile-preview">


            {preview ? (

              <img

                src={preview}

                alt="Profile"

              />

            ) : (

              <div className="profile-placeholder">

                {form.name
                  ?.charAt(0)
                  .toUpperCase()
                }

              </div>

            )}


          </div>





          <div className="input-group">


            <FaUser />

            <input

              type="text"

              name="name"

              value={form.name}

              placeholder="Full Name"

              onChange={handleChange}

              required

            />


          </div>






          <div className="input-group">


            <FaEnvelope />


            <input

              type="email"

              name="email"

              value={form.email}

              placeholder="Email"

              onChange={handleChange}

              required

            />


          </div>






          <div className="input-group">


            <FaLock />


            <input

              type="password"

              name="password"

              value={form.password}

              placeholder="New Password (optional)"

              onChange={handleChange}

            />


          </div>






          <div className="input-group">


            <input

              type="file"

              accept="image/*"

              onChange={handleImage}

            />


          </div>






          <button type="submit">


            {loading
              ? "Updating..."
              : "Save Changes"
            }


          </button>



        </form>



      </div>


    </div>

  );

}


export default EditProfile;