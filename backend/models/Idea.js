 const mongoose = require('mongoose');

const IdeaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    industry: {
      type: String,
      required: true,
    },
    funding_goal: {
      type: Number,
      required: true,
    },
    funding_received: {
      type: Number,
      default: 0,
    },
    description: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['active', 'funded', 'closed'],
      default: 'active',
    },
    entrepreneur_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    stage: {
      type: String,
      default: '',
    },
    market_size: {
      type: String,
      default: '',
    },
    traction: {
      type: String,
      default: '',
    },
    blind_pitch: {
      type: Boolean,
      default: false,
    },
    phases: [{
      name: String,
      amount: Number,
      description: String,
    }],
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

// Virtual for id
IdeaSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
IdeaSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

IdeaSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.Idea || mongoose.model('Idea', IdeaSchema);
