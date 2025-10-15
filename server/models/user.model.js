const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  created: {
    type: Date,
    default: Date.now
  },
  updated: {
    type: Date,
    default: Date.now
  }
});

// This will update the 'updated' field before saving the document
userSchema.pre('save', function(next) {
  this.updated = Date.now();
  next();
});

const User = mongoose.model("User", userSchema);

module.exports = User;
