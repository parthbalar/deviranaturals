import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Ensure you hash passwords (e.g., with bcryptjs) during signup
  role: { 
    type: String, 
    default: 'user', 
    enum: ['user', 'admin'] 
  }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);