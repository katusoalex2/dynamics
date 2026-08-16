import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Newsletter from '../../../../lib/models/Newsletter';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    if (!token) {
      return new NextResponse('Invalid unsubscribe token.', { status: 400 });
    }

    await dbConnect();
    const subscriber = await Newsletter.findOne({ unsubscribeToken: token });

    if (!subscriber) {
      return new NextResponse('Invalid or expired unsubscribe token.', { status: 400 });
    }

    subscriber.isActive = false;
    await subscriber.save();

    return new NextResponse('You have been successfully unsubscribed.', { status: 200, headers: { 'Content-Type': 'text/html' } });
  } catch (error: any) {
    return new NextResponse(error.message, { status: 500 });
  }
}
