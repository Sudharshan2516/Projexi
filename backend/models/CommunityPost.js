const mongoose = require('mongoose');

const CommunityPostSchema = new mongoose.Schema(
  {
    author_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    content: {
      type: String,
      required: true,
    },
    media_urls: {
      type: [String],
      default: [],
    },
    likes_count: {
      type: Number,
      default: 0,
    },
    comments_count: {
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
CommunityPostSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
CommunityPostSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

CommunityPostSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.CommunityPost || mongoose.model('CommunityPost', CommunityPostSchema);
