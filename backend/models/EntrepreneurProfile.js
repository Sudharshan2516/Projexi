const mongoose = require('mongoose');

const EntrepreneurProfileSchema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true,
      unique: true,
      ref: 'Profile',
    },
    company_name: {
      type: String,
      default: null,
    },
    industry: {
      type: String,
      default: null,
    },
    funding_stage: {
      type: String,
      default: null,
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
EntrepreneurProfileSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
EntrepreneurProfileSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

EntrepreneurProfileSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.EntrepreneurProfile || mongoose.model('EntrepreneurProfile', EntrepreneurProfileSchema);
