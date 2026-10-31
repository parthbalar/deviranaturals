import { connectToDatabase } from '@/app/lib/mongodb';
import Product from '@/app/models/Product';
import { addProduct } from '@/app/actions/product';
import Image from 'next/image';

// --- AUTH IMPORTS ---
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';

// Fetch existing products to display in the list
async function getProducts() {
  await connectToDatabase();
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  return products;
}

export default async function AdminProductsPage() {
  // --- AUTH CHECK ---
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'admin') {
    redirect('/');
  }

  // --- RENDER PAGE ---
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 font-sans pt-32 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* ================= HEADER ================= */}
        <div className="mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block mb-4">
            Atelier Control
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-stone-900">
              Inventory Dashboard
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-stone-500">
              Active Session: <span className="font-bold text-stone-900">{session.user.name}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* ================= LEFT COLUMN: ADD PRODUCT FORM ================= */}
          <div className="lg:col-span-4 h-fit lg:sticky lg:top-32">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200/80 pb-3 mb-8">
              Add New Formulation
            </h2>
            
            <form action={addProduct} className="space-y-8">
              
              {/* Product Name */}
              <div className="relative group">
                <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1 block">Product Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-stone-900 transition-colors rounded-none" 
                  placeholder="e.g., Radiance Botanical Serum" 
                />
              </div>

              {/* Price & Stock Row */}
              <div className="flex gap-6">
                <div className="flex-1 relative group">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1 block">Price (₹)</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    name="price" 
                    required 
                    className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-stone-900 transition-colors rounded-none" 
                    placeholder="2499.00" 
                  />
                </div>
                <div className="flex-1 relative group">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1 block">Initial Stock</label>
                  <input 
                    type="number" 
                    name="stock" 
                    defaultValue="10" 
                    required 
                    className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-stone-900 transition-colors rounded-none" 
                  />
                </div>
              </div>

              {/* Category */}
              <div className="relative group">
                <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1 block">Category</label>
                <select 
                  name="category" 
                  className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors rounded-none appearance-none"
                >
                  <option value="skincare">Skincare</option>
                  <option value="combo">Combo</option>
                  <option value="body">Body Care</option>
                </select>
                <div className="absolute right-0 top-7 pointer-events-none">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L5 5L9 1" stroke="#1c1c1c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Description */}
              <div className="relative group">
                <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1 block">Details & Philosophy</label>
                <textarea 
                  name="details" 
                  required 
                  rows="3" 
                  className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-stone-900 transition-colors rounded-none resize-none" 
                  placeholder="Elaborate on the extraction process and benefits..."
                ></textarea>
              </div>

              {/* Ingredients */}
              <div className="relative group">
                <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1 block">Key Botanicals (Comma separated)</label>
                <input 
                  type="text" 
                  name="ingredients" 
                  className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-stone-900 transition-colors rounded-none" 
                  placeholder="Cold-Pressed Rosehip, Squalane, Vitamin E" 
                />
              </div>

              {/* Imagery Uploads */}
              <div className="pt-4 space-y-4">
                <div>
                  <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-900 mb-2 block">Primary Visual *</label>
                  <input 
                    type="file" 
                    name="mainImage" 
                    accept="image/*" 
                    required 
                    className="w-full text-xs text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-[9px] file:uppercase file:tracking-[0.2em] file:font-bold file:bg-stone-200 file:text-stone-900 hover:file:bg-stone-300 transition-colors" 
                  />
                </div>
                
                <div>
                  <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 block">Secondary Visuals</label>
                  <input 
                    type="file" 
                    name="secondaryImage1" 
                    accept="image/*" 
                    className="w-full text-xs text-stone-400 file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-[9px] file:uppercase file:tracking-[0.2em] file:font-bold file:bg-stone-100 file:text-stone-600 hover:file:bg-stone-200 transition-colors mb-2" 
                  />
                  <input 
                    type="file" 
                    name="secondaryImage2" 
                    accept="image/*" 
                    className="w-full text-xs text-stone-400 file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-[9px] file:uppercase file:tracking-[0.2em] file:font-bold file:bg-stone-100 file:text-stone-600 hover:file:bg-stone-200 transition-colors" 
                  />
                </div>
              </div>

              {/* Featured Checkbox */}
              <div className="flex items-center gap-3 pt-4">
                <input 
                  type="checkbox" 
                  name="isFeatured" 
                  id="isFeatured" 
                  className="w-4 h-4 cursor-pointer accent-stone-900 border-stone-300 rounded-none" 
                />
                <label htmlFor="isFeatured" className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-900 cursor-pointer">
                  Feature on Flagship Homepage
                </label>
              </div>

              {/* Submit */}
              <button 
                type="submit" 
                className="w-full bg-stone-900 text-white font-bold py-4 uppercase tracking-[0.25em] text-[10px] hover:bg-black transition-colors rounded-none mt-4"
              >
                Commit Formulation
              </button>
            </form>
          </div>

          {/* ================= RIGHT COLUMN: PRODUCT LIST ================= */}
          <div className="lg:col-span-8 overflow-x-auto">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200/80 pb-3 mb-8">
              Current Archive
            </h2>
            
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-stone-200/80">
                  <th className="py-4 pr-4 font-bold text-[9px] uppercase tracking-[0.3em] text-stone-400 w-16">Item</th>
                  <th className="py-4 px-4 font-bold text-[9px] uppercase tracking-[0.3em] text-stone-400">Formulation</th>
                  <th className="py-4 px-4 font-bold text-[9px] uppercase tracking-[0.3em] text-stone-400">Price</th>
                  <th className="py-4 px-4 font-bold text-[9px] uppercase tracking-[0.3em] text-stone-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="py-16 text-center">
                      <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-stone-400">
                        The archive is currently empty.
                      </span>
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product._id.toString()} className="border-b border-stone-200/40 hover:bg-white transition-colors group">
                      
                      {/* Image */}
                      <td className="py-4 pr-4">
                        <div className="relative w-12 h-16 bg-[#F2EFE9] overflow-hidden">
                          {product.mainImage ? (
                            <Image 
                              src={product.mainImage} 
                              alt={product.name} 
                              fill 
                              className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" 
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="w-4 h-[1px] bg-stone-300"></span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Formulation Details */}
                      <td className="py-4 px-4">
                        <span className="text-sm font-medium text-stone-900 block">{product.name}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] text-stone-400 uppercase tracking-[0.1em]">{product.category}</span>
                          {product.isFeatured && (
                            <span className="text-[8px] bg-stone-900 text-white px-1.5 py-0.5 uppercase tracking-widest">
                              Featured
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Price */}
                      <td className="py-4 px-4">
                        <span className="text-sm font-light text-stone-900">₹{product.price.toFixed(2)}</span>
                      </td>

                      {/* Stock Status */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-stone-800' : 'bg-red-900'}`}></span>
                          <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500">
                            {product.stock > 0 ? `${product.stock} Units` : 'Archive'}
                          </span>
                        </div>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
        </div>
      </div>
    </div>
  );
}