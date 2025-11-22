import { NextRequest, NextResponse } from 'next/server';
import { updateContent } from '@/lib/cms';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    await updateContent(body);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    );
  }
}
