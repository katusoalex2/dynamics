import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Career from '../../../../lib/models/Career';
import { checkIsAdmin } from '../../../../lib/serverAuth';

// Admin route to update a career opening
export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const data = await req.json();

    const updatedCareer = await Career.findByIdAndUpdate(params.id, data, {
      new: true,
      runValidators: true,
    });

    if (!updatedCareer) {
      return NextResponse.json({ error: 'Opening not found' }, { status: 404 });
    }

    return NextResponse.json(updatedCareer);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Admin route to delete a career opening
export async function DELETE(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const career = await Career.findById(params.id);

    if (!career) {
      return NextResponse.json({ error: 'Opening not found' }, { status: 404 });
    }

    await career.deleteOne();

    return NextResponse.json({ message: 'Opening removed' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
