import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Service from '../../../../lib/models/Service';
import { checkIsAdmin } from '../../../../lib/serverAuth';

export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
    }

    await dbConnect();
    const data = await req.json();
    
    const service = await Service.findByIdAndUpdate(params.id, data, { new: true });
    if (!service) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    return NextResponse.json(service);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
    }

    await dbConnect();
    const service = await Service.findByIdAndDelete(params.id);
    if (!service) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
