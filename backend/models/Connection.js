const mongoose = require('mongoose');

const ConnectionSchema = new mongoose.Schema(
  {
    requester_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    recipient_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: false,
    },
  }
);

// Virtual for id
ConnectionSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
ConnectionSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

ConnectionSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.Connection || mongoose.model('Connection', ConnectionSchema);
