import { createHmac, timingSafeEqual } from 'crypto';
import { Request, Response, NextFunction } from 'express';

const SESSION_COOKIE = 'codebypii_admin_session';
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

function getSessionSecret(): string | undefined {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : undefined;
}

function sign(payload: string, secret: string): string {
  return createHmac('sha256', secret).update(payload).digest('base64url');
}

function safeEqual(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function adminCredentialsConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_USERNAME &&
    process.env.ADMIN_PASSWORD &&
    process.env.ADMIN_PASSWORD.length >= 12 &&
    getSessionSecret()
  );
}

export function credentialsMatch(username: string, password: string): boolean {
  const expectedUsername = process.env.ADMIN_USERNAME || '';
  const expectedPassword = process.env.ADMIN_PASSWORD || '';
  return safeEqual(username, expectedUsername) && safeEqual(password, expectedPassword);
}

export function createAdminSession(): { token: string; expiresAt: number } {
  const secret = getSessionSecret();
  if (!secret) throw new Error('ADMIN_SESSION_SECRET must be at least 32 characters long.');

  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const payload = Buffer.from(JSON.stringify({
    username: process.env.ADMIN_USERNAME,
    expiresAt,
  })).toString('base64url');

  return { token: `${payload}.${sign(payload, secret)}`, expiresAt };
}

function readCookie(request: Request, name: string): string | undefined {
  const cookieHeader = request.headers.cookie;
  if (!cookieHeader) return undefined;
  const cookie = cookieHeader.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return cookie?.slice(name.length + 1);
}

function isValidSession(token: string): boolean {
  const secret = getSessionSecret();
  const [payload, signature, extra] = token.split('.');
  if (!secret || !payload || !signature || extra) return false;

  if (!safeEqual(signature, sign(payload, secret))) return false;

  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      username?: unknown;
      expiresAt?: unknown;
    };
    return session.username === process.env.ADMIN_USERNAME
      && typeof session.expiresAt === 'number'
      && session.expiresAt > Date.now();
  } catch {
    return false;
  }
}

export function setAdminSessionCookie(res: Response, token: string): void {
  const secure = process.env.NODE_ENV === 'production';
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/api',
    maxAge: SESSION_DURATION_MS,
  });
}

export function clearAdminSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api',
  });
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!adminCredentialsConfigured()) {
    res.status(503).json({ success: false, message: 'Admin authentication is not configured.' });
    return;
  }

  const origin = req.get('origin');
  if (origin && origin !== (process.env.CORS_ORIGIN || 'http://localhost:5173')) {
    res.status(403).json({ success: false, message: 'Request origin is not allowed.' });
    return;
  }

  const token = readCookie(req, SESSION_COOKIE);
  if (!token || !isValidSession(token)) {
    res.status(401).json({ success: false, message: 'Please sign in to continue.' });
    return;
  }
  next();
}
