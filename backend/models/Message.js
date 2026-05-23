const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema(
  {
    sender_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    recipient_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    content: {
      type: String,
      required: true,
    },
    read: {
      type: Boolean,
      default: false,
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
MessageSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
MessageSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

MessageSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

// Indexes for faster queries
MessageSchema.index({ sender_id: 1, recipient_id: 1 });
MessageSchema.index({ recipient_id: 1, read: 1 });

module.exports = mongoose.models.Message || mongoose.model('Message', MessageSchema);
