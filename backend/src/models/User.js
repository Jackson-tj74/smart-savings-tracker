import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

  name: { 
    type: String, 
    required: true,  
    maxlength: 80,
    set: (value) => value.replace(/\s+/g, "") 
},
  
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true, 
        set: (value) => value.replace(/\s+/g, "") 
    },
  
    password: { 
        type: String, 
        required: true, 
        minlength: 8, 
        select: false,
        set: (value) => value.replace(/\s+/g, "") 
    }

}, { timestamps: true }
);

export default User = mongoose.model("User",userSchema)