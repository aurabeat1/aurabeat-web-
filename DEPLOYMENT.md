# AuraBeat Web - Deployment Guide

## Vercel Deployment

### Prerequisites
- Vercel account
- Vercel CLI (optional, for local testing)
- Apple Music developer credentials

### Step 1: Prepare Environment Variables

Create a `.env.local` file in the project root:

```
# Apple Music Credentials (required for Apple Music integration)
APPLE_TEAM_ID=your_apple_developer_team_id
APPLE_KEY_ID=your_apple_developer_key_id
APPLE_PRIVATE_KEY=-----BEGIN EC PRIVATE KEY-----
your_private_key_here
-----END EC PRIVATE KEY-----
APPLE_MUSIC_DEVELOPER_TOKEN=your_apple_music_developer_token (optional)

# Application Settings
NEXT_PUBLIC_APP_URL=https://your-aurabeat-project.vercel.app
API_BASE_URL=https://api.aurabeat.dev
```

**Important**: 
- Never commit `.env.local` to version control
- The `APPLE_PRIVATE_KEY` must have proper newline characters preserved
- `APPLE_MUSIC_DEVELOPER_TOKEN` is optional - can be generated server-side

### Step 2: Deploy to Vercel

**Option A: Via Vercel Dashboard**
1. Push code to GitHub/GitLab/Bitbucket
2. Import project in Vercel dashboard
3. Add environment variables in Vercel project settings
4. Deploy

**Option B: Via Vercel CLI**
```bash
vercel login
vercel --prod
```

### Step 3: Verify Deployment

1. Visit your Vercel URL
2. Check `/api/health` returns `{"status":"ok"}`
3. Check `/api/config` shows `isConfigured: true` (if credentials provided)
4. Test search functionality

### Step 4: Configure Custom Domain (Optional)

1. In Vercel dashboard, add custom domain
2. Update DNS records as instructed
3. Enable HTTPS

---

## Architecture Notes

### Frontend
- Next.js 14 with App Router
- Static HTML generation where possible
- Client-side routing for navigation
- MusicPlayer component at bottom of viewport

### API Routes
- All routes are Vercel serverless functions
- Apple Music calls made server-side only
- No long-running processes required
- Token caching for performance

### Environment Variable Configuration

| Variable | Required | Description |
|----------|----------|-------------|
| `APPLE_TEAM_ID` | Yes (for Apple Music) | Apple Developer Team ID |
| `APPLE_KEY_ID` | Yes (for Apple Music) | Apple Developer Key ID |
| `APPLE_PRIVATE_KEY` | Yes (for Apple Music) | .p8 private key |
| `APPLE_MUSIC_DEVEVELOPER_TOKEN` | Optional | Pre-generated developer token |
| `NEXT_PUBLIC_APP_URL` | Recommended | Application URL |
| `API_BASE_URL` | Recommended | Backend API base URL |

### Rate Limiting

Apple Music API has rate limits. The implementation:
- Caches developer tokens for 20 minutes
- Makes API calls from server-side only
- Returns honest errors if rate limited
- Does not fake playback or metadata

### Error Handling

All API routes return consistent error format:
```json
{
  "error": "Error message",
  "details": { ... }
}
```

Frontend displays user-friendly error messages.

---

## Rollback Procedure

If deployment fails:
1. Use Vercel dashboard to promote previous deployment
2. Or: `vercel rollback`
3. Restore `.env.local` if accidentally modified
4. Re-deploy with correct configuration