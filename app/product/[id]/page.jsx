import { connectToDatabase } from '@/app/lib/mongodb';
import Product from '@/app/models/Product';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import mongoose from 'mongoose';
import ProductGallery from '@/app/components/ProductGallery';
import AddToCartButton from '@/app/components/AddToCartButton';
import BuyNowButton from '@/app/components/BuyNowButton';

// Fetch the specific product from the database
async function getProduct(id) {
  await connectToDatabase();
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const product = await Product.findById(id).lean();
  
  if (!product) return null;

  return {
    ...product,
    _id: product._id.toString()
  };
}

export default async function ProductDetailsPage({ params }) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.id);

  if (!product) {
    notFound();
  }

  // Combine images into an array and pass them to the Client Component
  const allImages = [product.mainImage, ...(product.secondaryImages || [])].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-stone-800 selection:text-white pb-32 font-sans pt-24">
      
      {/* Minimal Editorial Breadcrumb Navigation */}
      <div className="max-w-[1400px] mx-auto pt-8 px-6 lg:px-12 mb-8">
        <div className="flex gap-3 text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400">
          <Link href="/" className="hover:text-stone-900 transition-colors duration-300">Home</Link>
          <span className="font-light">/</span>
          <Link href="/shop" className="hover:text-stone-900 transition-colors duration-300">The Collection</Link>
          <span className="font-light">/</span>
          <span className="text-stone-900">{product.category}</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* LEFT COLUMN: Interactive Image Gallery */}
        <div className="w-full lg:w-1/2">
          {/* Ensure your ProductGallery component is also updated to use sharp corners and remove drop shadows */}
          <ProductGallery images={allImages} productName={product.name} />
        </div>

        {/* RIGHT COLUMN: Product Info & Actions */}
        <div className="w-full lg:w-1/2">
          <div className="lg:sticky lg:top-36 h-fit">
            
            {/* Header section */}
            <div className="mb-12">
              <p className="text-[10px] text-stone-400 uppercase tracking-[0.4em] font-medium mb-4 block">
                {product.category}
              </p>
              <h1 className="text-4xl lg:text-5xl font-light text-stone-900 mb-6 tracking-tight leading-[1.1]">
                {product.name}
              </h1>
              
              <div className="flex items-center justify-between mt-8 pb-8 border-b border-stone-200/60">
                <p className="text-xl font-medium text-stone-900">
                  ₹{product.price.toFixed(2)}
                </p>
                
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-stone-800' : 'bg-red-900'}`}></span>
                  <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-stone-500">
                    {product.stock > 0 ? 'Available' : 'Archive / Sold Out'}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 mb-16">
              <AddToCartButton 
                product={product} 
                className="w-full border border-stone-900 bg-transparent text-stone-900 py-4 font-bold uppercase tracking-[0.25em] text-[10px] hover:bg-stone-900 hover:text-white transition-all duration-300 rounded-none"
              />
              <BuyNowButton 
                product={product} 
                className="w-full bg-stone-900 border border-stone-900 text-white py-4 font-bold uppercase tracking-[0.25em] text-[10px] hover:bg-stone-800 hover:border-stone-800 transition-all duration-300 rounded-none shadow-none"
              />
            </div>

            {/* Details Section */}
            <div className="mb-12 space-y-6">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-900 border-b border-stone-200/60 pb-3">
                The Formulation
              </h3>
              <p className="text-stone-500 font-light leading-relaxed text-sm">
                {product.details}
              </p>
            </div>

            {/* Ingredients Section */}
            {product.ingredients && product.ingredients.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-900 border-b border-stone-200/60 pb-3">
                  Key Botanicals
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.ingredients.map((ingredient, index) => (
                    <span 
                      key={index} 
                      className="text-[10px] text-stone-600 font-medium uppercase tracking-[0.15em] border border-stone-200/80 px-4 py-2.5 bg-white/50"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Shipping / Purity Notice (Optional but adds luxury trust) */}
            <div className="mt-16 pt-8 border-t border-stone-200/60 text-center">
               <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-400">
                  Cruelty-Free • Cold-Pressed • Violet Glass
               </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}