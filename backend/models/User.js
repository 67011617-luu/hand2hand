import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePicture: { 
    type: String, 
    default: "https://via.placeholder.com/150" // Default avatar
  },
  phone: { type: String, default: "" },
  soldItems: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Item' 
  }],
  wishlist: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Item' 
  }],
}, { timestamps: true });

export default mongoose.model("User", userSchema);