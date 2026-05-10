const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [3, 'Name must be at least 3 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
      match: [/^[0-9]{10}$/, 'Phone must be 10 digits'],
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      enum: ['BE', 'B.Tech', 'B.Sc', 'B.Com', 'BBA', 'BCA', 'MBA', 'MCA'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [16, 'Minimum age is 16'],
      max: [60, 'Maximum age is 60'],
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
    admissionDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);