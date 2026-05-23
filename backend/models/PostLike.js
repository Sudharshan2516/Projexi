const mongoose = require('mongoose');

const PostLikeSchema = new mongoose.Schema(
  {
    post_id: {
      type: String,
      required: true,
      ref: 'CommunityPost',
    },
    user_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: false,
    },
  }
);

// Create compound index for uniqueness
PostLikeSchema.index({ post_id: 1, user_id: 1 }, { unique: true });

// Virtual for id
PostLikeSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
PostLikeSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

PostLikeSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.PostLike || mongoose.model('PostLike', PostLikeSchema);
