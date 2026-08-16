import { NextRequest, NextResponse } from 'next/server';

// Public route to get active career openings
export async function GET(req: NextRequest) {
  try {
    const uri = process.env.MONGODB_URI;
    // Gracefully handle missing / placeholder MongoDB URI
    if (!uri || uri === 'mongodb+srv://...' || uri.includes('...')) {
      return NextResponse.json({ careers: [] });
    }

    const dbConnect = (await import('../../../lib/db')).default;
    const Career = (await import('../../../lib/models/Career')).default;

    await dbConnect();
    const careers = await Career.find({ isActive: true }).sort({ createdAt: -1 });
    return NextResponse.json({ careers });
  } catch (error: any) {
    // Return empty list instead of 500 so the UI shows the empty state
    console.error('[careers API]', error.message);
    return NextResponse.json({ careers: [] });
  }
}

// Admin route to create a new career opening
export async function POST(req: NextRequest) {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri || uri === 'mongodb+srv://...' || uri.includes('...')) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
    }

    const { checkIsAdmin } = await import('../../../lib/serverAuth');
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    const dbConnect = (await import('../../../lib/db')).default;
    const Career = (await import('../../../lib/models/Career')).default;

    await dbConnect();
    const data = await req.json();
    const career = await Career.create(data);
    return NextResponse.json(career, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
