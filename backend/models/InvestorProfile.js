const mongoose = require('mongoose');

const InvestorProfileSchema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true,
      unique: true,
      ref: 'Profile',
    },
    investment_focus: {
      type: [String],
      default: [],
    },
    investment_range: {
      type: String,
      default: null,
    },
    portfolio_size: {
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
InvestorProfileSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
InvestorProfileSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

InvestorProfileSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.InvestorProfile || mongoose.model('InvestorProfile', InvestorProfileSchema);
