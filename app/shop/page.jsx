import { connectToDatabase } from '@/app/lib/mongodb';
import Product from '@/app/models/Product';
import Image from 'next/image';
import Link from 'next/link';
import AddToCartButton from '@/app/components/AddToCartButton';
import BuyNowButton from '@/app/components/BuyNowButton';

async function getProducts() {
  await connectToDatabase();
  const products = await Product.find({}).sort({ createdAt: -1 }).lean();
  
  return products.map(product => ({
    ...product,
    _id: product._id.toString()
  }));
}

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] pb-32 selection:bg-black selection:text-white">
      
      {/* Editorial Header Section */}
      <section className="bg-[#FAF9F6] pt-32 pb-16 px-6 text-center border-b border-stone-200/80 mb-16">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block">
            Botanical Archive
          </span>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-stone-900">
            The Collection
          </h1>
          <div className="w-12 h-[1px] bg-stone-300 mx-auto my-4" />
          <p className="text-stone-600 font-light text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Formulated with profound respect for nature and skin biology. Uncompromising botanical luxury for your daily ritual.
          </p>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto">
        {products.length === 0 ? (
          <div className="text-center text-stone-400 py-32 bg-white border border-stone-200">
            <p className="text-sm font-light uppercase tracking-widest">Our collection is currently being updated. Check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {products.map((product) => (
              <div 
                key={product._id} 
                className="group flex flex-col bg-white border border-stone-200/80 rounded-none overflow-hidden hover:border-stone-900 transition-colors duration-500"
              >
                
                {/* Image Container with Luxury Zoom */}
                <Link href={`/product/${product._id}`} className="relative aspect-[4/5] bg-stone-100 overflow-hidden block">
                  {product.stock <= 0 && (
                    <div className="absolute top-4 left-4 z-20 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1">
                      Sold Out
                    </div>
                  )}
                  {product.mainImage ? (
                    <Image 
                      src={product.mainImage} 
                      alt={product.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs font-light">
                      No Image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                </Link>

                {/* Details & Actions Container */}
                <div className="p-6 flex flex-col flex-grow justify-between bg-white">
                  
                  <Link href={`/product/${product._id}`} className="block mb-6">
                    <p className="text-[9px] text-stone-400 uppercase tracking-[0.2em] mb-2 font-semibold">
                      {product.category}
                    </p>
                    <h3 className="text-base font-normal text-stone-900 mb-2 line-clamp-1 group-hover:text-stone-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-stone-900 font-medium text-sm">
                      ₹{product.price.toFixed(2)}
                    </p>
                  </Link>

                  {/* Minimalist Editorial Buttons */}
                  <div className="mt-auto flex flex-col gap-2 z-20">
                    <AddToCartButton 
                      product={product} 
                      className="w-full border border-stone-900 bg-white text-stone-900 py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-stone-900 hover:text-white transition-colors duration-300 rounded-none"
                    />
                    <BuyNowButton 
                      product={product} 
                      className="w-full bg-stone-900 border border-stone-900 text-white py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-stone-800 transition-colors duration-300 rounded-none"
                    />
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}