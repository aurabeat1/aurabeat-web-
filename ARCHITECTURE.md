# AuraBeat Web - Architecture

## Overview

AuraBeat Web is a premium music player application with official Apple Music integration, built as an independent project separate from the AMDL reference implementation.

## Architecture Layers

### 1. Frontend (Next.js + React)
- Deployed on Vercel
- Premium dark themed UI with responsive design
- MusicPlayer component with synchronized state
- Search, explore, library, and playback sections

### 2. API Routes (Next.js Serverless)
- Health check endpoint: `/api/health`
- Search: `/api/search?term=`
- Album details: `/api/albums/:id`
- Artist details: `/api/artists/:id`
- Track details: `/api/tracks/:id`
- Lyrics: `/api/lyrics/:id`
- Configuration: `/api/config`

### 3. Apple Music Integration
- Official Apple Music API via JWT Bearer tokens
- Server-side token generation (ES256 algorithm)
- Environment variable configuration required
- Catalog/us searches and metadata fetching

### 4. State Management
- React useState for track playback state
- Shared MusicPlayer component at bottom of viewport
- Synchronous controls (play/pause, seek, volume)

## Key Design Decisions

1. **Independent API**: All Apple Music calls go through server-side routes, never expose credentials to frontend
2. **No fake playback**: Player reflects actual API status - if Apple Music is not authorized, shows clear explanation
3. **Vercel-compatible**: All APIs are serverless functions; no long-running Go servers required
4. **Graceful degradation**: If Apple Music credentials are missing, config endpoint reports `isConfigured: false`
5. **Rate limiting**: Apple Music API calls are made server-side with token caching

## Deployment

- Frontend: Vercel (Next.js)
- API: Vercel Serverless Functions
- Apple Music: Official API with server-side auth
- No external database required for initial release

## Security

- Apple Music credentials never committed to source
- Environment variables via `.env.example`
- All API routes validate inputs and return consistent error format
- Content security headers on all API routes