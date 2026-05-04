import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import CallRequest from '@/models/CallRequest';
import { verifyToken } from '@/lib/jwt';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const token = req.headers.get('authorization')?.split(' ')[1];
    
    // Allow anonymous or logged in users to request callback, 
    // but preferred if they are logged in.
    let userId = null;
    if (token) {
      const decoded: any = verifyToken(token);
      if (decoded) userId = decoded.id;
    }

    const { phone, type, notes } = await req.json();
    
    const request = await CallRequest.create({
      farmer: userId, // Can be null for guest requests, though models usually require it.
      // Adjusting model for flexibility if needed, but for now assuming user exists.
      phone,
      type,
      notes,
    });

    return NextResponse.json(request, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    await dbConnect();
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded: any = verifyToken(token);
    if (!decoded || decoded.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const requests = await CallRequest.find().populate('farmer', 'name email').sort({ createdAt: -1 });
    return NextResponse.json(requests);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
