import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const config = {
    appName: 'AuraBeat Web',
    version: '1.0.0',
    appleMusic: {
      isConfigured: !!(
        process.env.APPLE_TEAM_ID &&
        process.env.APPLE_KEY_ID &&
        process.env.APPLE_PRIVATE_KEY &&
        process.env.APPLE_MUSIC_DEVELOPER_TOKEN
      ),
      teamId: process.env.APPLE_TEAM_ID ? 'configured' : undefined,
    },
    backendUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.aurabeat.dev',
  };

  return NextResponse.json(config);
}