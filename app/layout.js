import '@/app/globals.css';
import AuthProvider from '@/app/components/AuthProvider';
import { CartProvider } from '@/app/components/CartContext';
import ClientLayout from '@/app/ClientLayout';

export const metadata = {
  title: 'Devira Naturals',
  description: 'Purity in Every Drop',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <ClientLayout>
              {children}
            </ClientLayout>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}