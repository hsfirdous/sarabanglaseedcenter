import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Product from '@/models/Product';
import Input from '@/models/Input';
import Group from '@/models/Group';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await dbConnect();

    // Clear existing data (optional, but good for a clean seed)
    await User.deleteMany({});
    await Product.deleteMany({});
    await Input.deleteMany({});
    await Group.deleteMany({});

    // Create Dummy Users
    const hashedPassword = await bcrypt.hash('password123', 12);
    const farmer = await User.create({
      name: 'আব্দুর রহিম',
      email: 'farmer@example.com',
      password: hashedPassword,
      role: 'FARMER',
      district: 'বগুড়া',
      phone: '01700000001'
    });

    const supplier = await User.create({
      name: 'এগ্রো ট্রেডার্স',
      email: 'supplier@example.com',
      password: hashedPassword,
      role: 'SUPPLIER',
      district: 'ঢাকা',
      phone: '01700000002'
    });

    // Create Dummy Products
    await Product.create([
      {
        name: 'তাজা লাল টমেটো',
        category: 'সবজি',
        price: 40,
        quantity: 100,
        unit: 'kg',
        location: 'বগুড়া',
        image: 'https://images.unsplash.com/photo-1561136594-7f68413baa99?q=80&w=400&auto=format&fit=crop',
        farmer: farmer._id,
        description: 'সরাসরি জমি থেকে সংগৃহীত বিষমুক্ত টমেটো।'
      },
      {
        name: 'দেশি আম (হিমসাগর)',
        category: 'ফল',
        price: 120,
        quantity: 50,
        unit: 'kg',
        location: 'রাজশাহী',
        image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=400&auto=format&fit=crop',
        farmer: farmer._id,
        description: 'রাজশাহীর বিখ্যাত হিমসাগর আম।'
      }
    ]);

    // Create Dummy Inputs
    await Input.create([
      {
        name: 'ইউরিয়া সার',
        type: 'Fertilizer',
        price: 25,
        unit: 'kg',
        stock: 1000,
        supplier: supplier._id,
        bulkPricing: [{ minQuantity: 100, discountPercent: 10 }],
        image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'হাইব্রিড ধান বীজ',
        type: 'Seed',
        price: 150,
        unit: 'kg',
        stock: 500,
        supplier: supplier._id,
        bulkPricing: [{ minQuantity: 50, discountPercent: 15 }],
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&auto=format&fit=crop'
      }
    ]);

    // Create Dummy Group
    await Group.create({
      productType: 'মিনিকেট চাল',
      goalQuantity: 5000,
      currentQuantity: 3200,
      unit: 'kg',
      status: 'COLLECTING',
      creator: farmer._id,
      members: [{ farmer: farmer._id, quantity: 500 }]
    });

    return NextResponse.json({ message: 'Seed successful! Login with farmer@example.com / password123' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
