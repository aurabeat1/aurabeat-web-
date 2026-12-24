/** @type {import('next').Metadata} */
export const metadata = {
  title: 'AuraBeat Web - Home',
}

'client'

import Link from 'next/link'
import { useState } from 'react'
import MusicPlayer from '@/components/MusicPlayer'

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<any>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [nowPlaying, setNowPlaying] = useState<any>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchTerm.trim()) return
    setIsSearching(true)
    try {
      const res = await fetch(`/api/search?term=${encodeURIComponent(searchTerm)}`)
      const data = await res.json()
      setSearchResults(data)
    } catch (err) {
      console.error(err)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-100 mb-6">AuraBeat Web</h1>

      <form onSubmit={handleSearch} className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-8 max-w-md">
        <div className="flex gap-3">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search songs, artists, albums..."
            className="flex-1 bg-gray-800 text-white border rounded-l-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="bg-primary text-white px-6 py-3 rounded-r-xl font-medium hover:bg-primary/90 transition-colors"
          >
            {isSearching ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {searchResults && searchResults.results && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Songs */}
          {searchResults.results.songs && searchResults.results.songs.data.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-300 mb-4">Songs</h2>
              <ul className="space-y-3">
                {searchResults.results.songs.data.map((song: any) => (
                  <li
                    key={song.id}
                    className="flex items-center gap-4 p-3 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer"
                    onClick={() => setNowPlaying(song)}
                  >
                    <div className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center flex-shrink-0">
                      {song.artwork?.url ? (
                        <img
                          src={song.artwork?.url.replace('{w}1200', '{w}500').replace('{h}1200', '{h}500')}
                          alt={song.attributes.name}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <div className="text-sm text-gray-500">Album</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{song.attributes.name}</p>
                      <p className="text-xs text-gray-500">{song.attributes.artistName}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Albums */}
          {searchResults.results.albums && searchResults.results.albums.data.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-300 mb-4">Albums</h2>
              <ul className="space-y-3">
                {searchResults.results.albums.data.map((album: any) => (
                  <li
                    key={album.id}
                    className="flex items-center gap-4 p-3 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer"
                    onClick={() => setNowPlaying(album)}
                  >
                    <div className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center flex-shrink-0">
                      {album.artwork?.url ? (
                        <img
                          src={album.artwork?.url.replace('{w}1200', '{w}500').replace('{h}1200', '{h}500')}
                          alt={album.attributes.name}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <div className="text-sm text-gray-500">Album</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{album.attributes.name}</p>
                      <p className="text-xs text-gray-500">{album.attributes.artistName}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Artists */}
          {searchResults.results.artists && searchResults.results.artists.data.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-300 mb-4">Artists</h2>
              <ul className="space-y-3">
                {searchResults.results.artists.data.map((artist: any) => (
                  <li
                    key={artist.id}
                    className="flex items-center gap-4 p-3 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer"
                    onClick={() => setNowPlaying(artist)}
                  >
                    <div className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center flex-shrink-0">
                      {artist.image?.url ? (
                        <img
                          src={artist.image?.url}
                          alt={artist.attributes.name}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <div className="text-sm text-gray-500">Artist</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{artist.attributes.name}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Now Playing Bar */}
      {nowPlaying && (
        <MusicPlayer
          track={nowPlaying}
          setCurrentTrack={() => setNowPlaying(null)}
        />
      )}
    </main>
  )
}