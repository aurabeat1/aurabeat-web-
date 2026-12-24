# AuraBeat Web

**A premium music player application with official Apple Music integration.**

## Project Status

🚧 Under active development 🚧

## Features

- ✅ Premium dark themed music player interface
- ✅ Responsive desktop and mobile design
- ✅ Official Apple Music integration (where authorized)
- ✅ Search, explore, and library browsing
- ✅ Playback controls (play/pause, seek, volume)
- ✅ Track artwork display
- ✅ Lyrics when available
- ✅ Now playing bar at bottom of viewport
- ✅ Vercel deployment ready

## Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm
- Apple Music developer credentials (for full functionality)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd AuraBeatWeb

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Apple Music credentials

# Run development server
npm run dev
```

### Environment Variables

See `.env.example` for required variables:

```
APPLE_TEAM_ID=your_apple_developer_team_id
APPLE_KEY_ID=your_apple_developer_key_id
APPLE_PRIVATE_KEY=-----BEGIN EC PRIVATE KEY-----
your_private_key_here
-----END EC PRIVATE KEY-----
APPLE_MUSIC_DEVELOPER_TOKEN=optional_developer_token
NEXT_PUBLIC_APP_URL=https://your-aurabeat-project.vercel.app
API_BASE_URL=https://api.aurabeat.dev
```

## Project Structure

```
AuraBeatWeb/
├── app/                # Next.js App Router
│   ├── api/           # API routes
│   ├── page.tsx       # Home page
│   └── layout.tsx     # Root layout
├── components/         # React components
│   └── MusicPlayer.tsx # Playback controls
├── styles/            # CSS/styles
├── scripts/           # Build/deployment scripts
├── scripts/           # Build/deployment scripts
├── .env.example       # Environment variable template
├── package.json       # Dependencies and scripts
├── next.config.js     # Next.js configuration
└── tsconfig.json      # TypeScript configuration
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Apple Music Integration

AuraBeat Web uses official Apple Music APIs:

- **Apple Music API** for search and metadata
- **MusicKit** for playback where supported
- Server-side JWT token generation for authentication
- User authorization through official Apple flows

### Required Credentials

1. `APPLE_TEAM_ID` - Apple Developer Team ID
2. `APPLE_KEY_ID` - Apple Developer Key ID
3. `APPLE_PRIVATE_KEY` - .p8 private key for JWT
4. `APPLE_MUSIC_DEVELOPER_TOKEN` - Optional: pre-generated token

### Without Credentials

The application will:
- Show config endpoint indicating `isConfigured: false`
- Allow searching with limited functionality
- Display clear explanations when Apple Music features are unavailable

## Deployment

### Vercel

1. Push to GitHub/GitLab/Bitbucket
2. Import to Vercel
3. Add environment variables in Vercel settings
4. Deploy

See `DEPLOYMENT.md` for full deployment guide.

## Documentation

- `ARCHITECTURE.md` - System architecture overview
- `API_DOCUMENTATION.md` - Full API reference
- `REVERSE_ENGINEERING_REPORT.md` - Reverse engineering findings
- `OPENAPI.yaml` - OpenAPI 3.1 specification
- `DEPLOYMENT.md` - Deployment guide
- `SECURITY.md` - Security considerations
- `LICENSE_NOTICES.md` - Third-party licenses

## License

AuraBeat Web is released under the MIT License.

See `LICENSE_NOTICES.md` for full license text and third-party notices.

## Known Limitations

- Apple Music playback requires valid developer credentials
- Some features limited without Apple Music authorization
- No persistent account state (independent from AMDL)
- Vercel serverless function limits apply