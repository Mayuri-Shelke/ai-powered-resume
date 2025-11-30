const mongoose = require('mongoose');

const jobPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    index: true
  },
  company: {
    type: String,
    required: true
  },
  location: {
    type: String,
    index: true
  },
  remote: {
    type: Boolean,
    default: false,
    index: true
  },
  source: {
    type: String,
    enum: ['linkedin', 'indeed', 'naukri', 'instahyre', 'adzuna', 'other'],
    required: true
  },
  sourceUrl: {
    type: String,
    required: true,
    unique: true
  },
  jdText: {
    type: String,
    required: true
  },
  embedding: {
    type: [Number],
    default: []
  },
  salaryRange: {
    min: Number,
    max: Number,
    currency: String
  },
  skills: [String],
  experienceRequired: String,
  postedDate: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for vector search (MongoDB Atlas Vector Search)
jobPostSchema.index({ embedding: '2dsphere' });

module.exports = mongoose.model('JobPost', jobPostSchema);


