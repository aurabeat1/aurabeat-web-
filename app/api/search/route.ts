import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

let developerTokenCache: string | null = null;
let tokenExpiry = 0;

export function getDeveloperToken(): string {
  const now = Date.now();
  if (developerTokenCache && now < tokenExpiry - 60000) {
    return developerTokenCache;
  }

  const teamId = process.env.APPLE_TEAM_ID;
  const keyId = process.env.APPLE_KEY_ID;
  let privateKey = process.env.APPLE_PRIVATE_KEY;

  if (!teamId || !keyId || !privateKey) {
    throw new Error('Missing Apple Music credentials in environment variables.');
  }

  // Ensure privateKey has proper newlines
  privateKey = privateKey.replace(/\\n/g, '\n');

  const token = jwt.sign({}, privateKey, {
    algorithm: 'ES256',
    expiresIn: '20m',
    issuer: teamId,
    header: {
      alg: 'ES256',
      kid: keyId,
    },
  });

  developerTokenCache = token;
  tokenExpiry = now + 20 * 60 * 1000;

  return token;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('term');

  if (!query) {
    return NextResponse.json({ error: 'Missing search term' }, { status: 400 });
  }

  try {
    const developerToken = getDeveloperToken();

    const response = await fetch(
      `https://api.music.apple.com/v1/catalog/us/search?term=${encodeURIComponent(query)}&types=songs,albums,artists&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${developerToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: 'Search failed', details: errorData },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error('Search API error:', err);
    return NextResponse.json(
      { error: err.message || 'Internal server error' },
      { status: 500 }
    );
  }
}