# AuraBeat Web - Security Guide

## Security Principles

### 1. Credential Protection
- **Apple Music credentials never committed to source code**
- `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` stored in environment variables only
- `APPLE_MUSIC_DEVELOPER_TOKEN` stored in environment variables only
- All credentials excluded from `.gitignore` and version control

### 2. Environment Variable Management
- `.env.local` contains sensitive data - never commit
- `.env.example` provides template without real values
- Vercel automatically loads environment variables from project settings
- Local development uses `.env.local` file

### 3. API Route Security
- All API routes validate inputs
- Return consistent error format (no stack traces to clients)
- Rate limiting consideration for Apple Music API
- No CORS vulnerabilities (Next.js handles appropriately)

### 4. Input Validation
- All query parameters validated
- Missing required parameters return 400 with error message
- No endpoint accepts raw user input without sanitization
- Apple Music IDs validated as strings

### 5. Data Exposure Prevention
- No private user data stored in frontend
- Apple Music API responses limited to public metadata
- No user library access without explicit authorization
- No DRM-circumvention code

### 6. Headers Security
All API routes include these security headers:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`

### 7. Content Security
- No inline script evaluation
- Safe HTML rendering where needed
- Image domains restricted to `api.music.apple.com`
- No dangerous URL protocols

---

## What NOT to Do

### ❌ DO NOT
- Commit `.env` or `.env.local` files
- Print or log API keys or developer tokens
- Place private signing keys in frontend code
- Bypass Apple Music subscription requirements
- Bypass FairPlay DRM
- Extract protected media streams
- Generate fake ALAC or Dolby Atmos playback
- Advertise lossless unless actual playback path supports it
- Claim Apple Music works without proper authorization

### ✅ DO
- Keep all secrets in environment variables
- Use server-side only for Apple Music API calls
- Display clear explanations when Apple Music is not authorized
- Show accurate playback quality capability information
- Follow Apple's developer terms and conditions