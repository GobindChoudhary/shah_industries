import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  userType: {
    type: String,
    enum: ['Architect', 'Interior Designer', 'Builder/Contractor', 'Homeowner', 'Commercial Client', 'Other'],
    default: 'Homeowner'
  },
  company: {
    type: String,
    trim: true,
    default: ''
  },
  message: {
    type: String,
    required: true
  },
  productInquiry: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    default: null
  },
  productInquiryName: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['New', 'In Contact', 'Closed'],
    default: 'New'
  }
}, {
  timestamps: true
});

const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
export default Lead;
