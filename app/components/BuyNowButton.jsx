'use client';

import { useCart } from '@/app/components/CartContext';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function BuyNowButton({ product, className }) {
  const { addToCart } = useCart();
  const { data: session } = useSession();
  const router = useRouter();

  const handleBuyNow = (e) => {
    e.preventDefault();
    
    if (!session) {
      router.push('/signin');
      return;
    }

    // Add to cart and jump straight to the cart page
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      mainImage: product.mainImage,
      category: product.category
    });
    
    router.push('/cart');
  };

  return (
    <button 
      onClick={handleBuyNow}
      disabled={product.stock <= 0}
      className={`${className} disabled:opacity-30 disabled:cursor-not-allowed`}
    >
      Buy It Now
    </button>
  );
}