import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Newsletter from '../../../../lib/models/Newsletter';
import { checkIsAdmin } from '../../../../lib/serverAuth';
import { sendNewsletterBroadcast } from '../../../../lib/email';

// Admin route to blast a newsletter to all active subscribers
export async function POST(req: NextRequest) {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    const { subject, htmlContent } = await req.json();

    if (!subject || !htmlContent) {
      return NextResponse.json({ error: 'Subject and HTML content are required' }, { status: 400 });
    }

    await dbConnect();
    const subscribers = await Newsletter.find({ isActive: true });

    if (subscribers.length === 0) {
      return NextResponse.json({ error: 'No active subscribers to send to' }, { status: 400 });
    }

    // Process emails sequentially to avoid hitting Vercel's execution time/memory limits
    let successCount = 0;
    for (const sub of subscribers) {
      try {
        await sendNewsletterBroadcast(sub.email, subject, htmlContent, sub.unsubscribeToken);
        successCount++;
      } catch (err) {
        console.error(`Failed to send newsletter to ${sub.email}:`, err);
      }
    }

    return NextResponse.json({ message: `Newsletter sent to ${successCount} out of ${subscribers.length} subscribers.` });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
