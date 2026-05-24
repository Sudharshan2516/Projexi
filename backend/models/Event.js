const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    image_url: {
      type: String,
      default: '',
    },
    event_type: {
      type: String,
      enum: ['summit', 'workshop', 'networking', 'webinar', 'demo-day', 'other'],
      default: 'other',
    },
    max_attendees: {
      type: Number,
      default: 0,
    },
    organizer_id: {
      type: String,
      required: true,
      ref: 'Profile',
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
EventSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
EventSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

EventSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.Event || mongoose.model('Event', EventSchema);
