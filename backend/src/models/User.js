import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  
   avatar:{
     type:String,
     required:false,
   },
  avatarPublicId: { type: String, select: false },
  firstName: { 
    type: String, 
    required: true,  
    maxlength: 80,
    set: (value) => value.replace(/\s+/g, "") 
},
  
  lastName: { 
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

    emailVerified: { type: Boolean, default: false },
    emailVerificationTokenHash: { type: String, select: false },
    emailVerificationExpires: { type: Date, select: false },
    passwordResetTokenHash: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false },
  
    password: { 
        type: String, 
        required: true, 
        minlength: 8, 
        select: false,
        set: (value) => value.replace(/\s+/g, "") 
    },

    role: {
      type: String,
      enum: ['client', 'Admin'],
      default: 'client',
   },
    
    
}, { timestamps: true }
);

const User = mongoose.model("User",userSchema)
export default User
