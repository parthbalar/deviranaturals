'use client';

import { useCart } from '@/app/components/CartContext';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function AddToCartButton({ product, className }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevents accidental navigation if wrapped near links
    
    if (!session) {
      router.push('/signin');
      return;
    }

    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      mainImage: product.mainImage,
      category: product.category
    });
    
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button 
      onClick={handleAddToCart}
      disabled={product.stock <= 0}
      className={`${className} disabled:opacity-30 disabled:cursor-not-allowed ${
        added ? '!bg-green-600 !border-green-600 !text-white' : ''
      }`}
    >
      {added ? 'Added!' : 'Add to Cart'}
    </button>
  );
}