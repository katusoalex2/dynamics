import { NextRequest, NextResponse } from 'next/server';

// Public route to get published news articles
export async function GET(req: NextRequest) {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri || uri === 'mongodb+srv://...' || uri.includes('...')) {
      return NextResponse.json({ articles: [] });
    }

    const dbConnect = (await import('../../../lib/db')).default;
    const NewsArticle = (await import('../../../lib/models/NewsArticle')).default;

    await dbConnect();
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '10');

    const articles = await NewsArticle.find({ isPublished: true })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(limit)
      .populate('author', 'firstName lastName');

    return NextResponse.json({ articles });
  } catch (error: any) {
    console.error('[news API]', error.message);
    return NextResponse.json({ articles: [] });
  }
}

// Protected route to create a new news article (Admin only)
export async function POST(req: NextRequest) {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri || uri === 'mongodb+srv://...' || uri.includes('...')) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
    }

    const { checkIsAdmin, getAuthUser } = await import('../../../lib/serverAuth');
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    const user = await getAuthUser(req);
    const dbConnect = (await import('../../../lib/db')).default;
    const NewsArticle = (await import('../../../lib/models/NewsArticle')).default;

    await dbConnect();
    const data = await req.json();

    if (data.isPublished && !data.publishedAt) {
      data.publishedAt = new Date();
    }

    data.author = user?.id;
    const article = await NewsArticle.create(data);
    return NextResponse.json(article, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
