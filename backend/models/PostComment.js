const mongoose = require('mongoose');

const PostCommentSchema = new mongoose.Schema(
  {
    post_id: {
      type: String,
      required: true,
      ref: 'CommunityPost',
    },
    author_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    content: {
      type: String,
      required: true,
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
PostCommentSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
PostCommentSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

PostCommentSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.PostComment || mongoose.model('PostComment', PostCommentSchema);
