// 'use client';

// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function Loader() {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Check if a reload/session flag exists, or trigger on every mount
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 1200); // 1.2 seconds loading duration

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <AnimatePresence>
//       {isLoading && (
//         <motion.div
//           initial={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//           className="fixed inset-0 z-[9999] bg-[#FAF9F6] flex flex-col items-center justify-center pointer-events-none font-sans"
//         >
//           <div className="space-y-4 text-center">
//             <motion.h1 
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="text-xl sm:text-2xl font-light tracking-[0.4em] text-stone-900 uppercase"
//             >
//               Devira Naturals
//             </motion.h1>
            
//             <div className="w-24 h-[1px] bg-stone-300 mx-auto overflow-hidden relative">
//               <motion.div 
//                 initial={{ x: '-100%' }}
//                 animate={{ x: '100%' }}
//                 transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
//                 className="absolute inset-0 bg-stone-900"
//               />
//             </div>

//             <motion.p 
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.2, duration: 0.6 }}
//               className="text-[9px] uppercase tracking-[0.3em] font-medium text-stone-400"
//             >
//               Loading Atelier
//             </motion.p>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }








'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Total duration before the curtain splits open
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1, delay: 1.2 }} // Clean exit after doors slide
          className="fixed inset-0 z-[9999] pointer-events-none font-sans overflow-hidden flex items-center justify-center"
        >
          {/* ================= LEFT CURTAIN SLIDE ================= */}
          <motion.div 
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            className="absolute top-0 left-0 w-1/2 h-full bg-[#141412] z-10 border-r border-[#141412]"
          />

          {/* ================= RIGHT CURTAIN SLIDE ================= */}
          <motion.div 
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            className="absolute top-0 right-0 w-1/2 h-full bg-[#141412] z-10"
          />

          {/* ================= CENTER LUXURY BRANDING ================= */}
          <div className="relative z-20 text-center px-6 space-y-4">
            
            {/* Subtitle Stagger */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.5em] font-medium text-stone-400 block">
                Private Reserve &bull; Biophotonic
              </span>
            </motion.div>

            {/* Main Title Reveal */}
            <motion.div 
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-[0.35em] text-[#FAF9F6] uppercase">
                Devira Naturals
              </h1>
            </motion.div>

            {/* Micro Gold/Stone Accent Line */}
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-76 h-[1px] bg-stone-500 mx-auto origin-center"
            />
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}