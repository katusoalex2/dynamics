import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Newsletter from '../../../../lib/models/Newsletter';
import { sendNewsletterWelcome } from '../../../../lib/email';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { email } = await req.json();

    const exists = await Newsletter.findOne({ email });

    if (exists) {
      if (!exists.isActive) {
        exists.isActive = true;
        await exists.save();
        return NextResponse.json({ message: 'Resubscribed successfully!' });
      }
      return NextResponse.json({ error: 'You are already subscribed.' }, { status: 400 });
    }

    const unsubscribeToken = crypto.randomBytes(32).toString('hex');
    await Newsletter.create({ email, unsubscribeToken });

    try {
      await sendNewsletterWelcome(email);
    } catch (error) {
      console.error('Failed to send welcome email:', error);
    }

    return NextResponse.json({ message: 'Subscribed successfully!' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
