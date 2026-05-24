const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema(
  {
    recipient_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    sender_id: {
      type: String,
      ref: 'Profile',
    },
    type: {
      type: String,
      enum: ['investment', 'connection', 'message', 'event', 'idea_view', 'product_inquiry', 'system'],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      default: '',
    },
    read: {
      type: Boolean,
      default: false,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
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
NotificationSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
NotificationSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Notification', NotificationSchema);
