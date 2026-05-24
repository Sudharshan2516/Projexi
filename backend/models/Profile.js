const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    full_name: {
      type: String,
      default: null,
    },
    role: {
      type: String,
      enum: ['entrepreneur', 'investor', 'dealer', 'admin'],
      required: true,
    },
    avatar_url: {
      type: String,
      default: null,
    },
    bio: {
      type: String,
      default: null,
    },
    location: {
      type: String,
      default: null,
    },
    phone: {
      type: String,
      default: null,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    verified_at: {
      type: Date,
      default: null,
    },
    verified_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Profile',
      default: null,
    },
    rating: {
      type: Number,
      default: 0,
    },
  },
  {
    collection: 'profiles',
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

// Virtual for id
ProfileSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
ProfileSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    delete ret.password;
    return ret;
  },
});

ProfileSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    delete ret.password;
    return ret;
  },
});

// Ensure model is correctly exported with explicit collection name
const Profile = mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);
module.exports = Profile;
