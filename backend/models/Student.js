const mongoose = require("mongoose");


const studentSchema = new mongoose.Schema(
  {

    studentName: {
      type: String,
      required: true,
    },


    age: {
      type: Number,
      required: true,
    },


    department: {
      type: String,
      required: true,
    },


    email: {
      type: String,
      required: true,
    },


    skills: {
      type: String,
      required: true,
    },


    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
image: {
  type: String,
  default: ""
},

imageFileId: {
  type: String,
  default: ""
},
  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model("Student", studentSchema);