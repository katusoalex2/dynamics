import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Career from '../../../../lib/models/Career';
import { checkIsAdmin } from '../../../../lib/serverAuth';

// Admin route to get all career openings (including inactive)
export async function GET(req: NextRequest) {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const careers = await Career.find().sort({ createdAt: -1 });

    return NextResponse.json({ careers });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
