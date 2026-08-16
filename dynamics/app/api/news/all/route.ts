import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import NewsArticle from '../../../../lib/models/NewsArticle';
import { checkIsAdmin } from '../../../../lib/serverAuth';

// Admin route to get all news articles (including drafts)
export async function GET(req: NextRequest) {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();
    const articles = await NewsArticle.find()
      .sort({ createdAt: -1 })
      .populate('author', 'firstName lastName');

    return NextResponse.json({ articles });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
