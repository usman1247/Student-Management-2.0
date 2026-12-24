require("dotenv").config();

const cloudinary = require("./config/imagekit");


cloudinary.uploader.upload(
  "./test.jpg",
  {
    folder: "student-management"
  }
)
.then(result => {

  console.log("UPLOAD SUCCESS");
  console.log(result.secure_url);

})
.catch(error => {

  console.log("UPLOAD FAILED");
  console.log(error);

});