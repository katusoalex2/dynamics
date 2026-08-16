import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Newsletter from '../../../../lib/models/Newsletter';
import { checkIsAdmin } from '../../../../lib/serverAuth';

// Admin route to get all active subscribers
export async function GET(req: NextRequest) {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const subscribers = await Newsletter.find({ isActive: true })
      .select('-unsubscribeToken')
      .sort({ createdAt: -1 });

    return NextResponse.json({ subscribers });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
