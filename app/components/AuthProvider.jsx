'use client';


import { SessionProvider } from 'next-auth/react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function AuthProvider({ children }) {
  return <SessionProvider>
    
    {children}
    
    </SessionProvider>;
}