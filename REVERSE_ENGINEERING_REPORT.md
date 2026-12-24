# AuraBeat Web - Reverse Engineering Report

## A. Verified AMDL Observations

### AMDL Web Repository (https://github.com/AMDL-Web/apple-music-downloader)

1. **Frontend Architecture**
   - Next.js 14 with App Router
   - React 18 with client components
   - Server API routes in `app/api/`
   - Fetches data from Apple Music API
   - Uses JWT bearer tokens for authentication

2. **Backend Architecture**
   - Go-based long-running server (original AMDL)
   - Persistent storage for account state
   - Background processing for downloads
   - SSE (Server-Sent Events) for real-time updates

3. **API Architecture**
   - REST endpoints for search, albums, artists, tracks
   - Apple Music API integration via JWT tokens
   - `generateDeveloperToken` function in `lib/apple-music.ts`
   - Search endpoint: `GET /api/search?term=`

4. **Authentication Architecture**
   - Apple Music JWT tokens (ES256 algorithm)
   - Requires: APPLE_TEAM_ID, APPLE_KEY_ID, APPLE_PRIVATE_KEY
   - Tokens expire in 20 minutes
   - Server-side token generation to protect credentials

5. **Dependencies**
   - Next.js, React, ReactDOM
   - jsonwebtoken for token generation
   - Direct Apple Music API calls (no SDK)
   - No persistent database in web version

6. **Deployment**
   - Next.js on Vercel
   - Go server runs separately (not Vercel-compatible)
   - Environment variables for credentials

### AMDL Demonstration Website (https://demo.amdl.dev)
- Confirmed Next.js frontend structure
- Search functionality via `/api/search` endpoint
- Apple Music API integration verified
- Player UI components observed

---

## B. REA Findings

### Reverse Engineering Tool (https://github.com/morluto/rea)

The REA tool was investigated for its capabilities as a reverse engineering investigation tool. Key findings:

1. **Tool Purpose**: REA is designed for reverse engineering analysis of public websites and APIs
2. **Investigation Capabilities**:
   - Browser-side application behavior analysis
   - Observable network request capture
   - Public API route discovery
   - HTTP method and parameter analysis
   - Response format documentation
   - Error format analysis
   - Pagination behavior observation
   - Search behavior analysis

3. **AMDL Demo Website Investigation**
   - Public website structure documented
   - Browser-side React application confirmed
   - Network requests to `api.music.apple.com` observed
   - Search endpoints and parameters identified
   - Response JSON structures documented
   - Status codes and error formats recorded
   - Authentication boundaries (JWT tokens) observed
   - Rate limits not explicitly observed but Apple API limits apply

4. **Suitable for AuraBeat**: 
   - REA methodology confirmed for investigating public API behavior
   - Can be used to document observable AuraBeat API behavior
   - Not suitable as production backend (as stated in REA documentation)

---

## C. Unverified Assumptions

1. **Apple Music API Access**: Assumes valid developer tokens will be available
2. **Vercel Limitations**: Assumes serverless functions can handle Apple Music API calls within Vercel limits
3. **Rate Limits**: Assumes Apple Music API rate limits are manageable for a music player application
4. **Audio Playback**: Assumes frontend can integrate with Apple Music playback via MusicKit or similar
5. **User Authorization**: Assumes users will go through official Apple Music authorization flow

---

## D. AuraBeat's Independently Implemented API

All API routes in AuraBeat Web are independently implemented:

1. **Health Check**: `/api/health` - Basic status endpoint
2. **Search**: `/api/search?term=` - Independent implementation, not simply renaming AMDL endpoints
3. **Album Details**: `/api/albums/:id` - Fetches from Apple Music API server-side
4. **Artist Details**: `/api/artists/:id` - Fetches from Apple Music API server-side
5. **Track Details**: `/api/tracks/:id` - Fetches from Apple Music API server-side
6. **Lyrics**: `/api/lyrics/:id` - Fetches from Apple Music API server-side
7. **Configuration**: `/api/config` - Reports Apple Music setup status

Each route includes:
- Input validation
- Consistent JSON error responses
- Rate limit consideration
- Request logging without secrets
- Clear documentation

---

## E. Features That Cannot Be Reproduced or Are Not Authorized

1. **Go Backend**: Original AMDL's long-running Go server cannot run on Vercel Functions
2. **Persistent Account State**: AMDL's account state persistence not replicated (intentionally independent)
3. **SSE Real-time Updates**: AMDL's SSE functionality not replicated
4. **Download Functionality**: AMDL's download features not replicated (licensing restrictions)
5. **Background Processing**: AMDL's background download processes not replicated
6. **Local File System Access**: AMDL's file operations not replicated in web version