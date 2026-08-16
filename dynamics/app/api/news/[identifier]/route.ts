import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import NewsArticle from '../../../../lib/models/NewsArticle';
import { checkIsAdmin } from '../../../../lib/serverAuth';

/**
 * GET  /api/news/[identifier]  — public, fetches by slug
 * PUT  /api/news/[identifier]  — admin, updates by MongoDB _id
 * DELETE /api/news/[identifier] — admin, deletes by MongoDB _id
 */

export async function GET(
  req: NextRequest,
  props: { params: Promise<{ identifier: string }> }
) {
  const params = await props.params;
  try {
    await dbConnect();

    const article = await NewsArticle.findOne({
      slug: params.identifier,
      isPublished: true,
    }).populate('author', 'firstName lastName');

    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json({ article });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  props: { params: Promise<{ identifier: string }> }
) {
  const params = await props.params;
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const data = await req.json();

    const article = await NewsArticle.findById(params.identifier);
    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    // Set publishedAt timestamp if being published for the first time
    if (data.isPublished && !article.isPublished && !article.publishedAt) {
      data.publishedAt = new Date();
    }

    const updated = await NewsArticle.findByIdAndUpdate(
      params.identifier,
      data,
      { new: true, runValidators: true }
    );

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  props: { params: Promise<{ identifier: string }> }
) {
  const params = await props.params;
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const article = await NewsArticle.findById(params.identifier);

    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    await article.deleteOne();
    return NextResponse.json({ message: 'Article removed' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
