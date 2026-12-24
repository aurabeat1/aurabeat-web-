# AuraBeat Web API Documentation

## Base URL
`https://your-vercel-project.vercel.app/api`

## Health Check

### GET /api/health

Check if the API is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

**Status Codes:**
- `200` - API is healthy

---

## Search

### GET /api/search

Search for songs, albums, and artists.

**Query Parameters:**
- `term` (required): Search query string
- `id`: Optional specific ID to look up (for album/artist/track lookups)

**Response:**
```json
{
  "results": {
    "songs": {
      "data": [
        {
          "id": "1701234567",
          "attributes": {
            "name": "Song Title",
            "artistName": "Artist Name",
            "duration": 215
          },
          "artwork": {
            "url": "https://example.com/artwork.jpg"
          }
        }
      ],
      "count": 10
    },
    "albums": {
      "data": [...],
      "count": 10
    },
    "artists": {
      "data": [...],
      "count": 10
    }
  }
}
```

**Error Responses:**
- `400`: Missing search term
- `500`: Search failed - check server logs

---

## Album Details

### GET /api/albums/:id

Fetch album details by Apple Music ID.

**Response:**
```json
{
  "data": {
    "id": "1701234567",
    "attributes": {
      "name": "Album Title",
      "artistName": "Artist Name",
      "releaseDate": "2024-01-01",
      "totalTracks": 12,
      "artwork": {
        "url": "https://example.com/artwork.jpg"
      }
    }
  }
}
```

**Error Responses:**
- `400`: Missing album ID
- `404`: Album not found
- `500`: Server error

---

## Artist Details

### GET /api/artists/:id

Fetch artist details by Apple Music ID.

**Response:**
```json
{
  "data": {
    "id": "1701234567",
    "attributes": {
      "name": "Artist Name",
      "genreNames": ["Pop", "Rock"],
      "artwork": {
        "url": "https://example.com/artwork.jpg"
      }
    }
  }
}
```

**Error Responses:**
- `400`: Missing artist ID
- `404`: Artist not found
- `500`: Server error

---

## Track Details

### GET /api/tracks/:id

Fetch track details by Apple Music ID.

**Response:**
```json
{
  "data": {
    "id": "1701234567",
    "attributes": {
      "name": "Track Title",
      "artistName": "Artist Name",
      "albumName": "Album Title",
      "duration": 215,
      "trackNumber": 3,
      "discNumber": 1,
      "artwork": {
        "url": "https://example.com/artwork.jpg"
      }
    }
  }
}
```

**Error Responses:**
- `400`: Missing track ID
- `404`: Track not found
- `500`: Server error

---

## Lyrics

### GET /api/lyrics/:id

Fetch lyrics by Apple Music lyrics ID.

**Response:**
```json
{
  "data": {
    "attributes": {
      "text": "Lyrics text here...",
      "lastRefreshed": "2024-01-01T00:00:00Z"
    }
  }
}
```

**Error Responses:**
- `400`: Missing lyrics ID
- `404`: Lyrics not available
- `500`: Server error

---

## Configuration

### GET /api/config

Get application configuration status.

**Response:**
```json
{
  "appName": "AuraBeat Web",
  "version": "1.0.0",
  "appleMusic": {
    "isConfigured": true,
    "teamId": "12345678",
    "developerToken": "cached"
  },
  "backendUrl": "https://api.aurabeat.dev"
}
```

**Note:** `developerToken` is omitted for security when not needed.

**Error Responses:**
- `500`: Configuration fetch failed