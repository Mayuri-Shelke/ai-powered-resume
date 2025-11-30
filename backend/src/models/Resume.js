const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  s3Key: {
    type: String,
    required: true
  },
  sections: {
    summary: String,
    skills: [String],
    experience: [{
      role: String,
      company: String,
      duration: String,
      bullets: [String]
    }],
    education: [{
      school: String,
      degree: String,
      field: String,
      year: String
    }]
  },
  embedding: {
    type: [Number],
    default: []
  },
  atsKeywords: [String],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update updatedAt on save
resumeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Resume', resumeSchema);


