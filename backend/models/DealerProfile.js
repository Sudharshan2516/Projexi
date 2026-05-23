const mongoose = require('mongoose');

const DealerProfileSchema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true,
      unique: true,
      ref: 'Profile',
    },
    business_name: {
      type: String,
      default: null,
    },
    product_categories: {
      type: [String],
      default: [],
    },
    service_area: {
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
DealerProfileSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
DealerProfileSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

DealerProfileSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.DealerProfile || mongoose.model('DealerProfile', DealerProfileSchema);
