const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['codes', 'fixtures', 'drainage', 'water-supply', 'venting', 'gas-fitting', 'safety', 'tools'],
  },
  content: {
    type: String,
    required: true,
  },
  canadianStandard: {
    type: String,
    default: '',
  },
  province: {
    type: String,
    default: 'All Provinces',
  },
  imageUrl: {
    type: String,
    default: '',
  },
  order: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Topic', topicSchema);
