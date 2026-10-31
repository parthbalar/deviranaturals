'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import ScrollToTop from '@/app/components/ScrollToTop';
import Loader from '@/app/components/Loader';

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  
  // Check if current route is signin or signup
  const isAuthPage = pathname === '/signin' || pathname === '/signup';

  return (
    <>
        <Loader />
      {!isAuthPage && <Navbar />}
      <main>{children}</main>
      {!isAuthPage && <Footer />}
      <ScrollToTop/>
    </>
  );
}