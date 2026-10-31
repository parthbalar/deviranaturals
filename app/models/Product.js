import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  details: { type: String, required: true },
  ingredients: { type: [String], default: [] }, // Array of ingredient strings
  
  // Images
  mainImage: { type: String, required: true },
  secondaryImages: { type: [String], default: [] },
  
  // E-commerce Essentials
  stock: { type: Number, default: 0 },
  category: { type: String, default: 'skincare' },
  isFeatured: { type: Boolean, default: false },
  
  // Reviews (embedded for now, can be expanded later)
  reviews: [{
    user: String,
    rating: Number,
    comment: String,
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);