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
      enum: ['Short Tops', 'Churidars', 'Salwars'],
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