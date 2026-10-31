'use server';

import { connectToDatabase } from '@/app/lib/mongodb';
import Contact from '@/app/models/Contact';

export async function submitContactInquiry(formData) {
  try {
    await connectToDatabase();

    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    if (!name || !email || !subject || !message) {
      return { success: false, error: 'All fields are required.' };
    }

    const newInquiry = new Contact({
      name,
      email,
      subject,
      message,
    });

    await newInquiry.save();

    return { success: true };
  } catch (error) {
    console.error('Failed to submit contact inquiry:', error);
    return { success: false, error: 'Server error. Please try again later.' };
  }
}