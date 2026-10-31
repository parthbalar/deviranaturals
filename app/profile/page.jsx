'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('orders');

  // Protect the route - redirect if not logged in
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/signin');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center pt-32 pb-32">
        <span className="text-[9px] uppercase tracking-[0.4em] font-medium text-stone-400 animate-pulse">
          Accessing Dossier...
        </span>
      </div>
    );
  }

  if (!session) return null; // Prevent flicker before redirect

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-stone-800 selection:text-white font-sans pt-32 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* ================= HEADER ================= */}
        <div className="mb-16 md:mb-24 border-b border-stone-200/80 pb-8">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block mb-4">
            Private Account
          </span>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-stone-900">
            Welcome, {session.user?.name || 'Client'}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* ================= LEFT SIDEBAR: NAVIGATION ================= */}
          <div className="lg:col-span-3">
            <nav className="flex flex-col space-y-6 lg:sticky lg:top-32">
              <button 
                onClick={() => setActiveTab('orders')}
                className={`text-left text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-300 w-fit ${
                  activeTab === 'orders' 
                    ? 'text-stone-900 border-b border-stone-900 pb-1' 
                    : 'text-stone-400 hover:text-stone-900'
                }`}
              >
                Order Archive
              </button>
              
              <button 
                onClick={() => setActiveTab('details')}
                className={`text-left text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-300 w-fit ${
                  activeTab === 'details' 
                    ? 'text-stone-900 border-b border-stone-900 pb-1' 
                    : 'text-stone-400 hover:text-stone-900'
                }`}
              >
                Account Details
              </button>
              
              <button 
                onClick={() => setActiveTab('addresses')}
                className={`text-left text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-300 w-fit ${
                  activeTab === 'addresses' 
                    ? 'text-stone-900 border-b border-stone-900 pb-1' 
                    : 'text-stone-400 hover:text-stone-900'
                }`}
              >
                Address Book
              </button>

              <div className="pt-8 mt-8 border-t border-stone-200/80">
                <button 
                  onClick={() => signOut()}
                  className="text-left text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 hover:text-red-900 transition-colors w-fit"
                >
                  Secure Logout
                </button>
              </div>
            </nav>
          </div>

          {/* ================= RIGHT COLUMN: CONTENT TAB ================= */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: ORDER ARCHIVE */}
              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-900 border-b border-stone-200/80 pb-3 mb-8">
                    Past Formulations
                  </h2>
                  
                  {/* Empty State for Orders */}
                  <div className="py-24 text-center border border-stone-200/60 bg-white">
                    <p className="text-sm font-light text-stone-500 mb-6">No previous orders found in your archive.</p>
                    <button 
                      onClick={() => router.push('/shop')}
                      className="inline-block px-10 py-4 border border-stone-900 text-stone-900 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-stone-900 hover:text-white transition-colors duration-300"
                    >
                      Explore the Collection
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: ACCOUNT DETAILS */}
              {activeTab === 'details' && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-900 border-b border-stone-200/80 pb-3 mb-8">
                    Dossier Details
                  </h2>
                  
                  <div className="max-w-xl space-y-10">
                    <div className="space-y-2 group">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-400 block">
                        Full Name
                      </label>
                      <input 
                        type="text" 
                        readOnly
                        value={session.user?.name || ''}
                        className="w-full bg-transparent border-b border-stone-300 py-3 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors rounded-none"
                      />
                    </div>

                    <div className="space-y-2 group">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-400 block">
                        Email Address
                      </label>
                      <input 
                        type="email" 
                        readOnly
                        value={session.user?.email || ''}
                        className="w-full bg-transparent border-b border-stone-300 py-3 text-sm text-stone-500 focus:outline-none focus:border-stone-900 transition-colors rounded-none"
                      />
                      <p className="text-[9px] text-stone-400 uppercase tracking-[0.1em] font-medium pt-2">
                        To change your primary email, please contact the concierge.
                      </p>
                    </div>

                    {session.user?.role === 'admin' && (
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-400 block">
                          Security Clearance
                        </label>
                        <p className="text-sm font-medium text-stone-900 py-3 border-b border-stone-300">
                          Admin / Atelier Access
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* TAB 3: ADDRESS BOOK */}
              {activeTab === 'addresses' && (
                <motion.div
                  key="addresses"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-900 border-b border-stone-200/80 pb-3 mb-8">
                    Saved Destinations
                  </h2>
                  
                  <div className="py-24 text-center border border-stone-200/60 bg-white">
                    <p className="text-sm font-light text-stone-500 mb-6">No shipping destinations have been saved.</p>
                    <button className="inline-block px-10 py-4 border border-stone-900 text-stone-900 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-stone-900 hover:text-white transition-colors duration-300">
                      Add New Address
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}