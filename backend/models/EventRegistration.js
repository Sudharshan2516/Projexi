const mongoose = require('mongoose');

const EventRegistrationSchema = new mongoose.Schema(
  {
    event_id: {
      type: String,
      required: true,
      ref: 'Event',
    },
    user_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
  },
  {
    timestamps: {
      createdAt: 'registered_at',
      updatedAt: false,
    },
  }
);

// Create compound index for uniqueness
EventRegistrationSchema.index({ event_id: 1, user_id: 1 }, { unique: true });

// Virtual for id
EventRegistrationSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
EventRegistrationSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

EventRegistrationSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.EventRegistration || mongoose.model('EventRegistration', EventRegistrationSchema);
