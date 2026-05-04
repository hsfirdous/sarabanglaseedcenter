import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Group from '@/models/Group';
import { verifyToken } from '@/lib/jwt';

export async function GET() {
  try {
    await dbConnect();
    const groups = await Group.find().populate('creator', 'name').sort({ createdAt: -1 });
    return NextResponse.json(groups);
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
    if (!decoded || decoded.role !== 'FARMER') {
      return NextResponse.json({ error: 'Only farmers can create groups' }, { status: 403 });
    }

    const data = await req.json();
    const group = await Group.create({
      ...data,
      creator: decoded.id,
    });

    return NextResponse.json(group, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await dbConnect();
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded: any = verifyToken(token);
    const { groupId, quantity } = await req.json();

    const group = await Group.findById(groupId);
    if (!group) return NextResponse.json({ error: 'Group not found' }, { status: 404 });

    group.members.push({ farmer: decoded.id, quantity });
    group.currentQuantity += quantity;

    if (group.currentQuantity >= group.goalQuantity) {
      group.status = 'READY';
    }

    await group.save();
    return NextResponse.json(group);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
