const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['Electronics', 'Documents', 'Clothing', 'Accessories', 'Others'],
  },
  type: {
    type: String,
    required: [true, 'Please provide a type (lost/found)'],
    enum: ['lost', 'found'],
  },
  location: {
    type: String,
    required: [true, 'Please provide the location'],
  },
  date: {
    type: Date,
    default: Date.now,
  },
  image: {
    type: String, // URL to the image (e.g., Cloudinary or local path)
    default: 'https://via.placeholder.com/300?text=No+Image',
  },
  status: {
    type: String,
    enum: ['pending', 'claimed', 'resolved'],
    default: 'pending',
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Add text index for search
itemSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Item', itemSchema);
