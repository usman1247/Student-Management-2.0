const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const imagekit = require("../config/imagekit");

const User = require("../models/User");


// ==========================
// Signup
// ==========================
const signup = async (req, res) => {

  try {

    const {
      name,
      email,
      password
    } = req.body;


    if (!name || !email || !password) {

      return res.status(400).json({
        message: "Please fill in all fields",
      });

    }


    const existingUser = await User.findOne({ email });


    if (existingUser) {

      return res.status(400).json({
        message: "Email already registered",
      });

    }



    const hashedPassword = await bcrypt.hash(password, 10);



    let profileImage = "";

    let profileImageFileId = "";



    if (req.file) {


      const uploadResponse = await imagekit.upload({

        file: req.file.buffer,

        fileName:
          `${Date.now()}-${req.file.originalname}`,

        folder:
          "/student-management/profile",

      });



      profileImage = uploadResponse.url;

      profileImageFileId = uploadResponse.fileId;

    }




    const user = await User.create({

      name,

      email,

      password: hashedPassword,

      profileImage,

      profileImageFileId,

    });




    res.status(201).json({

      message: "User registered successfully",

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

        profileImage: user.profileImage,

      },

    });



  } catch (error) {


    console.error(error);


    res.status(500).json({

      message: error.message,

    });


  }

};




// ==========================
// Login
// ==========================
const login = async (req, res) => {

  try {


    const {
      email,
      password
    } = req.body;



    if (!email || !password) {

      return res.status(400).json({

        message: "Please fill in all fields",

      });

    }



    const user = await User.findOne({ email });



    if (!user) {

      return res.status(400).json({

        message: "Invalid email or password",

      });

    }



    const isMatch = await bcrypt.compare(
      password,
      user.password
    );



    if (!isMatch) {

      return res.status(400).json({

        message: "Invalid email or password",

      });

    }



    const token = jwt.sign(

      {
        id: user._id,
      },

      process.env.JWT_SECRET,

      {
        expiresIn:"7d",
      }

    );



    res.status(200).json({

      message:"Login successful",

      token,


      user:{

        id:user._id,

        name:user.name,

        email:user.email,

        profileImage:user.profileImage,

      }

    });



  } catch(error) {


    console.error(error);


    res.status(500).json({

      message:error.message,

    });


  }

};





// ==========================
// Update Profile Image Only
// ==========================
const updateProfileImage = async (req,res)=>{


  try{


    const user = await User.findById(req.user.id);



    if(!user){

      return res.status(404).json({

        message:"User not found"

      });

    }



    if(!req.file){

      return res.status(400).json({

        message:"Please select an image"

      });

    }




    if(user.profileImageFileId){

      await imagekit.deleteFile(
        user.profileImageFileId
      );

    }




    const uploadResponse = await imagekit.upload({

      file:req.file.buffer,

      fileName:
      `${Date.now()}-${req.file.originalname}`,

      folder:
      "/student-management/profile",

    });




    user.profileImage =
    uploadResponse.url;



    user.profileImageFileId =
    uploadResponse.fileId;



    await user.save();




    res.status(200).json({

      message:"Profile image updated successfully",

      user:{

        id:user._id,

        name:user.name,

        email:user.email,

        profileImage:user.profileImage,

      }

    });



  }catch(error){


    console.error(error);


    res.status(500).json({

      message:error.message

    });


  }


};






// ==========================
// Update Complete Profile
// ==========================
const updateProfile = async(req,res)=>{


  try{


    const user = await User.findById(req.user.id);



    if(!user){

      return res.status(404).json({

        message:"User not found"

      });

    }




    const {
      name,
      email,
      password
    } = req.body;





    if(name){

      user.name = name;

    }




    if(email){

      user.email = email;

    }





    if(password){

      user.password =
      await bcrypt.hash(password,10);

    }





    // Update image if selected

    if(req.file){



      if(user.profileImageFileId){

        await imagekit.deleteFile(
          user.profileImageFileId
        );

      }




      const uploadResponse =
      await imagekit.upload({

        file:req.file.buffer,

        fileName:
        `${Date.now()}-${req.file.originalname}`,

        folder:
        "/student-management/profile",

      });




      user.profileImage =
      uploadResponse.url;



      user.profileImageFileId =
      uploadResponse.fileId;


    }





    await user.save();




    res.status(200).json({

      message:"Profile updated successfully",

      user:{

        id:user._id,

        name:user.name,

        email:user.email,

        profileImage:user.profileImage,

      }

    });



  }catch(error){


    console.error(error);


    res.status(500).json({

      message:error.message

    });


  }


};





module.exports = {

  signup,

  login,

  updateProfileImage,

  updateProfile,

};