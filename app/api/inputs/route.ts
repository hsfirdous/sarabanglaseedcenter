import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Input from '@/models/Input';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    let query: any = {};
    if (type) query.type = type;

    const inputs = await Input.find(query).populate('supplier', 'name').sort({ createdAt: -1 });
    return NextResponse.json(inputs);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded: any = verifyToken(token);
    if (!decoded || decoded.role !== 'SUPPLIER') {
      return NextResponse.json({ error: 'Only suppliers can upload inputs' }, { status: 403 });
    }

    const data = await req.json();
    const input = await Input.create({
      ...data,
      supplier: decoded.id,
    });

    return NextResponse.json(input, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
