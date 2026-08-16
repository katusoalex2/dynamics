import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Project from '../../../lib/models/Project';
import { checkIsAdmin } from '../../../lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const projects = await Project.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    return NextResponse.json({ projects });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const data = await req.json();

    const project = await Project.create(data);
    return NextResponse.json(project, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
