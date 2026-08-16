import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import User from '../../../../lib/models/User';
import NewsArticle from '../../../../lib/models/NewsArticle';
import Career from '../../../../lib/models/Career';
import Newsletter from '../../../../lib/models/Newsletter';
import { checkIsAdmin } from '../../../../lib/serverAuth';

export async function GET(req: NextRequest) {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Not authorized as an admin' }, { status: 403 });
    }

    await dbConnect();

    const totalUsers = await User.countDocuments();
    const totalArticles = await NewsArticle.countDocuments({ isPublished: true });
    const activeOpenings = await Career.countDocuments({ isActive: true });
    const totalSubscribers = await Newsletter.countDocuments({ isActive: true });

    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('firstName lastName email createdAt');

    const recentArticles = await NewsArticle.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title category isPublished createdAt');

    return NextResponse.json({
      stats: {
        totalUsers,
        totalArticles,
        activeOpenings,
        totalSubscribers,
      },
      recentUsers,
      recentArticles,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
