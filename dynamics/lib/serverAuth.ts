import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from './db';
import User from './models/User';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isAdmin: boolean;
}

/**
 * Validates the JWT from the Authorization header and returns the user payload.
 * Useful for Next.js App Router API Routes.
 */
export async function getAuthUser(req: NextRequest): Promise<AuthUser | null> {
  const authHeader = req.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    return {
      id: decoded.id,
      email: decoded.email,
      firstName: decoded.firstName,
      lastName: decoded.lastName,
      isAdmin: decoded.isAdmin,
    };
  } catch (error) {
    return null;
  }
}

/**
 * Checks if the user is authenticated and is an admin by querying the DB
 * to ensure their admin status hasn't been revoked since the token was issued.
 */
export async function checkIsAdmin(req: NextRequest): Promise<boolean> {
  const user = await getAuthUser(req);
  if (!user) return false;

  await dbConnect();
  const dbUser = await User.findById(user.id).select('isAdmin');
  
  if (!dbUser || !dbUser.isAdmin) {
    return false;
  }

  return true;
}
