'use client'

import { useState, useEffect } from 'react'

type Track = {
  id: string
  name: string
  artist: string
  artworkUrl?: string
  duration?: number
  isPlaying?: boolean
}

interface MusicPlayerProps {
  track: Track
  setCurrentTrack: () => void
  initialVolume?: number
}

export default function MusicPlayer({
  track,
  setCurrentTrack,
  initialVolume = 0.7,
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(initialVolume)
  const [seekPosition, setSeekPosition] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    if (track.duration) {
      setDuration(track.duration)
    }
  }, [track.duration])

  const togglePlay = () => {
    setIsPlaying(prev => !prev)
  }

  const seek = (e: React.MouseEvent, percent: number) => {
    e.stopPropagation()
    setSeekPosition(percent * (duration || 1))
  }

  const setVolumeLevel = (e: React.ChangeEvent) => {
    const percent = e.target.value / 100
    setVolume(percent)
  }

  return (
    <div className="bg-gray-900 border-t border-gray-800 p-4 fixed bottom-0 left-0 right-0">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {track.artworkUrl ? (
              <img
                src={track.artworkUrl}
                alt={track.name}
                className="w-12 h-12 rounded object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded bg-gray-700 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-gray-400" viewBox="0 0 24 24">
                  <path d="M14.5 4.8a9.9 9.9 0 0 1 1.8 3.7 5.8 5.8 0 1 0-1.9-10.4 5.8 5.8 0 0 0 1.8 3.7zm-5.3 7.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zm7.85-1.9l-3.37 2.15a1.1 1.1 0 0 1-.68.35h-5.06a1.1 1.1 0 1 1 0-2.2h5.06l-3.52-2.23a1.1 1.1 0 0 1.16-.58h4.18a1.1 1.1 0 1 1 0 2.2z"/>
                </svg>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white truncate">{track.name}</p>
              <p className="text-xs text-gray-400">{track.artist}</p>
            </div>
          </div>
          <button
            onClick={togglePlay}
            className="p-2 rounded bg-primary/20 hover:bg-primary/30 transition-colors"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg className="w-5 h-5 text-green-500" viewBox="0 0 24 24">
                <rect x="6" y="4" width="4" height="16"/>
                <rect x="14" y="4" width="4" height="16"/>
              </svg>
            ) : (
              <svg className="w-5 h-5 text-gray-300" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7L8 5z"/>
              </svg>
            )}
          </button>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => setCurrentTrack()}
            className="text-xs text-gray-400 hover:text-white transition-colors"
            aria-label="Previous"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path d="M15.41 7.41L14 12l-5.41 5.41L10 18l6-6z"/>
            </svg>
          </button>
          <span className="text-sm text-gray-300">
            {Math.floor(seekPosition / 60)}:{String(Math.round(seekPosition % 60)).padStart(2, '0')} / 
            {Math.floor(duration / 60)}:{String(duration % 60).padStart(2, '0')}
          </span>
          <button
            onClick={() => setCurrentTrack()}
            className="text-xs text-gray-400 hover:text-white transition-colors"
            aria-label="Next"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path d="M10 5l7.55 7.11L15.55 12l-1.67 1.48L10 18l-7.55-7.11L2.45 12l1.67-1.48z"/>
            </svg>
          </button>
          <div className="w-32 h-2 bg-gray-700 rounded overflow-hidden">
            <div
              className="h-full bg-primary w-1/3 transform transition-transform"
              style={{ width: `${(seekPosition / (duration || 1)) * 100}%` }}
            />
          </div>
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={seekPosition}
            onChange={(e) => setSeekPosition(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer"
            aria-label="Seek"
          />
          <div>
            <span className="text-xs text-gray-300">{volume * 100 | 0}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={setVolumeLevel}
            className="w-24 accent-primary cursor-pointer"
          />
        </div>
      </div>
    </div>
  )
}