const mongoose = require('mongoose');

const ParcelRequestSchema = mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    traveler: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    parcelDetails: {
      itemType: {
        type: String,
        required: true,
      },
      description: {
        type: String,
      },
      weight: {
        type: Number,
        required: true,
      },
      weightUnit: {
        type: String,
        enum: ['kg', 'lbs'],
        default: 'kg',
      },
      totalItem: {
        type: Number,
        required: true,
      },
      specialHandling: {
        type: [String],
      },
    },
    pickupLocation: {
      address: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      postalCode: {
        type: String,
      },
      coordinates: {
        type: [Number], 
        index: '2dsphere', 
      },
    },
    destinationLocation: {
      address: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      postalCode: {
        type: String,
      },
      coordinates: {
        type: [Number], 
        index: '2dsphere', 
      },
    },
    deliveryTimeframe: {
      pickupStartDate: {
        type: Date,
        required: true,
      },
      pickupEndDate: {
        type: Date,
      },
      deliveryStartDate: {
        type: Date,
        required: true,
      },
      deliveryEndDate: {
        type: Date,
      },
    },
    offerPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'in-transit', 'delivered', 'cancelled'],
      default: 'pending',
    },
    contactInfo: {
      phone: { type: String },
      email: { type: String },
    },
  },
  {
    timestamps: true,
  }
);

const ParcelRequest = mongoose.model('ParcelRequest', ParcelRequestSchema);

module.exports = ParcelRequest;
