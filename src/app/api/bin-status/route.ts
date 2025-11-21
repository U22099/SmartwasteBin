import { NextResponse } from 'next/server';
import { getBinStatus, setBinStatus } from '@/lib/db';

export async function GET() {
  const empty = getBinStatus() === 'Empty' ? true : false;
  return NextResponse.json({ empty });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { empty } = body;

    if (empty === undefined) {
      return NextResponse.json({ error: 'Missing empty field' }, { status: 400 });
    }

    const newStatus = setBinStatus(empty ? 'Empty' : 'Filled') === "Empty" ? true : false;
    return NextResponse.json({ empty: newStatus });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
