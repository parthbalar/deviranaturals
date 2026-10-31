'use server'

import fs from 'fs';
import path from 'path';
import { connectToDatabase } from '@/app/lib/mongodb';
import Product from '@/app/models/Product';
import { revalidatePath } from 'next/cache';

export async function addProduct(formData) {
  try {
    await connectToDatabase();

    // 1. Ensure the public/products directory exists
    const uploadDir = path.join(process.cwd(), 'public/products');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // 2. Helper function to save a file
    const saveFile = async (file) => {
      if (!file || file.size === 0) return null;
      const buffer = Buffer.from(await file.arrayBuffer());
      // Clean filename and add timestamp to prevent overwriting
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);
      return `/products/${fileName}`; // This is the URL to save in MongoDB
    };

    // 3. Process Main Image
    const mainImageFile = formData.get('mainImage');
    const mainImageUrl = await saveFile(mainImageFile);

    if (!mainImageUrl) {
      throw new Error('Main image is required');
    }

    // 4. Process Secondary Images (up to 4)
    const secondaryUrls = [];
    for (let i = 1; i <= 4; i++) {
      const file = formData.get(`secondaryImage${i}`);
      if (file && file.size > 0) {
        const url = await saveFile(file);
        if (url) secondaryUrls.push(url);
      }
    }

    // 5. Parse Text Data
    // Convert comma-separated ingredients into an array
    const ingredientsRaw = formData.get('ingredients') || '';
    const ingredientsArray = ingredientsRaw.split(',').map(item => item.trim()).filter(Boolean);

    // 6. Save to MongoDB
    const newProduct = await Product.create({
      name: formData.get('name'),
      price: Number(formData.get('price')),
      details: formData.get('details'),
      ingredients: ingredientsArray,
      mainImage: mainImageUrl,
      secondaryImages: secondaryUrls,
      stock: Number(formData.get('stock')),
      category: formData.get('category'),
      isFeatured: formData.get('isFeatured') === 'on',
    });

    // Refresh the admin page to show the new product
    revalidatePath('/admin/products');
    
    return { success: true, message: 'Product added successfully!' };

  } catch (error) {
    console.error('Failed to add product:', error);
    return { success: false, message: error.message || 'Failed to add product' };
  }
}