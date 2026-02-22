import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { revenue, debt, cashFlow } = await req.json();

    if (
      typeof revenue !== 'number' ||
      typeof debt !== 'number' ||
      typeof cashFlow !== 'number'
    ) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    // Example simple scoring logic
    const score = Math.round((revenue - debt + cashFlow) / 3);

    return NextResponse.json({ score });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}