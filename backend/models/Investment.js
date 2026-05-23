const mongoose = require('mongoose');

const InvestmentSchema = new mongoose.Schema(
  {
    idea_id: {
      type: String,
      required: true,
      ref: 'Idea',
    },
    investor_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    amount: {
      type: Number,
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
InvestmentSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
InvestmentSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

InvestmentSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.Investment || mongoose.model('Investment', InvestmentSchema);
