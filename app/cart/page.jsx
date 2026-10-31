'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/app/components/CartContext'; // Adjust path if necessary
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, isMounted } = useCart();

  // Prevent hydration mismatch by waiting for mount
  if (!isMounted) return null;

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 150; // Example logic: Free shipping over ₹5000
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-stone-800 selection:text-white font-sans pt-32 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* ================= HEADER ================= */}
        <div className="mb-16 border-b border-stone-200/80 pb-8">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block mb-4">
            Client Checkout
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-stone-900">
              Personal Bag
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-stone-500">
              {cartItems.length} {cartItems.length === 1 ? 'Formulation' : 'Formulations'} selected
            </p>
          </div>
        </div>

        {cartItems.length === 0 ? (
          /* ================= EMPTY STATE ================= */
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="py-24 text-center flex flex-col items-center"
          >
            <p className="text-lg font-light text-stone-500 mb-8">Your bag is currently empty.</p>
            <Link 
              href="/shop" 
              className="inline-flex items-center justify-center px-12 py-4 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-black transition-colors duration-300"
            >
              Continue Exploration
            </Link>
          </motion.div>
        ) : (
          /* ================= POPULATED CART LAYOUT ================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* LEFT COLUMN: Items List */}
            <div className="lg:col-span-7 xl:col-span-8">
              <div className="hidden md:grid grid-cols-12 gap-4 border-b border-stone-200/80 pb-4 mb-8 text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400">
                <div className="col-span-6">Formulation</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <div className="space-y-8">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div 
                      key={item._id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-4 items-center group pb-8 border-b border-stone-200/40"
                    >
                      {/* Image & Title */}
                      <div className="w-full md:col-span-6 flex items-center gap-6">
                        <Link href={`/product/${item._id}`} className="relative w-20 h-28 bg-[#F2EFE9] overflow-hidden shrink-0 block">
                          {item.mainImage ? (
                            <Image 
                              src={item.mainImage} 
                              alt={item.name} 
                              fill 
                              className="object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500" 
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="w-4 h-[1px] bg-stone-300"></span>
                            </div>
                          )}
                        </Link>
                        <div className="flex flex-col">
                          <Link href={`/product/${item._id}`} className="text-sm font-medium text-stone-900 hover:text-stone-500 transition-colors block mb-1">
                            {item.name}
                          </Link>
                          <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-4 block">
                            ₹{item.price.toFixed(2)}
                          </span>
                          <button 
                            onClick={() => removeFromCart(item._id)}
                            className="text-left text-[9px] uppercase tracking-[0.2em] font-bold text-stone-900 hover:text-red-800 transition-colors w-fit border-b border-stone-900 pb-0.5"
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="w-full md:col-span-3 flex justify-between md:justify-center items-center">
                        <span className="md:hidden text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400">Quantity</span>
                        <div className="flex items-center border border-stone-300">
                          <button 
                            onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))}
                            className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 h-8 flex items-center justify-center text-xs font-medium text-stone-900 bg-white">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="w-full md:col-span-3 flex justify-between md:justify-end items-center">
                        <span className="md:hidden text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400">Total</span>
                        <span className="text-sm font-medium text-stone-900">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT COLUMN: Order Summary */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="bg-white border border-stone-200/80 p-8 lg:sticky lg:top-32">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-900 border-b border-stone-200/80 pb-4 mb-6">
                  The Summary
                </h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-light text-stone-600">Subtotal</span>
                    <span className="font-medium text-stone-900">₹{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-light text-stone-600">Shipping</span>
                    <span className="font-medium text-stone-900">
                      {shipping === 0 ? 'Complimentary' : `₹${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[9px] text-stone-400 font-medium tracking-[0.1em] text-right mt-1">
                      Free shipping on orders over ₹5,000
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center border-t border-stone-200/80 pt-6 mb-8">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-stone-900">Total</span>
                  <span className="text-lg font-medium text-stone-900">₹{total.toFixed(2)}</span>
                </div>

                <div className="space-y-4">
                  <button className="w-full bg-stone-900 text-white font-bold py-4 uppercase tracking-[0.25em] text-[10px] hover:bg-black transition-colors rounded-none">
                    Proceed to Checkout
                  </button>
                  <p className="text-center text-[9px] text-stone-400 uppercase tracking-[0.1em] font-medium pt-2">
                    Secure Encrypted Transaction
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}