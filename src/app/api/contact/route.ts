import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // For demo: log to server console (on Vercel it's visible in function logs)
    console.log('Contact received:', JSON.stringify(body));
    // Return success (real app should persist or send email)
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Contact error', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
