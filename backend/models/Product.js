const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    dealer_id: {
      type: String,
      required: true,
      ref: 'Profile',
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    moq: {
      type: Number,
      default: 1,
    },
    image_urls: {
      type: [String],
      default: [],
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
ProductSchema.virtual('id').get(function () {
  return this._id.toString();
});

// Ensure virtual fields are serialized
ProductSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

ProductSchema.set('toObject', {
  virtuals: true,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.Product || mongoose.model('Product', ProductSchema);
