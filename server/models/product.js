const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true 
    },
    category: {
      type: String,
      required: true,
      enum: ['Salwar suits', 'Cotton kurta sets', 'co-ord sets','party wears','western','bestsellers & new arrivals'],
    },
    price: { 
      type: Number, 
      required: true 
    },
    image: { 
      type: String, 
      default: '' 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);