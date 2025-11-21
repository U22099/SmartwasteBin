import { NextResponse } from 'next/server';
import { getBinStatus, setBinStatus } from '@/lib/db';

export async function GET() {
  const status = getBinStatus();
  return NextResponse.json({ status });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { status } = body;

    if (status !== 'Filled' && status !== 'Not Filled') {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const newStatus = setBinStatus(status);
    return NextResponse.json({ status: newStatus });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
