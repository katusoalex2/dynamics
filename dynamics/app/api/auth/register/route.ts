import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import User from '../../../../lib/models/User';
import { sendVerificationEmail } from '../../../../lib/email';
import jwt from 'jsonwebtoken';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { firstName, lastName, email, password } = await req.json();

    const userExists = await User.findOne({ email });

    if (userExists) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationExpires = new Date(Date.now() + 30 * 60 * 1000); // 30 mins

    const user = await User.create({
      firstName,
      lastName,
      email,
      password,
      emailVerificationCode: verificationCode,
      emailVerificationExpires: verificationExpires,
    });

    try {
      await sendVerificationEmail(user.email, verificationCode);
    } catch (error) {
      console.error('Email send failed:', error);
    }

    return NextResponse.json({ message: 'User registered successfully. Please verify email.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
