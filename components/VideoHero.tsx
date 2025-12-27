'use client'

import { useState, useRef, useEffect } from 'react'

interface VideoHeroProps {
  videoSrc?: string
  posterSrc?: string
  className?: string
  children?: React.ReactNode
}

export default function VideoHero({ 
  videoSrc, 
  posterSrc, 
  className = '',
  children 
}: VideoHeroProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current && videoSrc) {
      videoRef.current.addEventListener('loadeddata', () => setIsLoaded(true))
    }
  }, [videoSrc])

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  if (!videoSrc) {
    return (
      <div className={`relative w-full aspect-video bg-black/5 ${className}`}>
        {children}
      </div>
    )
  }

  return (
    <div className={`relative w-full aspect-video overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        poster={posterSrc}
        loop
        muted
        playsInline
        onLoadedData={() => setIsLoaded(true)}
      >
        <source src={videoSrc} type="video/mp4" />
        <source src={videoSrc} type="video/webm" />
      </video>
      
      {/* Overlay subtil pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-black/10" />
      
      {/* Contrôles de lecture élégants */}
      <div className="absolute bottom-6 right-6 z-10">
        <button
          onClick={isPlaying ? handlePause : handlePlay}
          className="w-12 h-12 flex items-center justify-center bg-white/90 hover:bg-white transition-all duration-300 backdrop-blur-sm"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg className="w-5 h-5 text-dark-gray" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-dark-gray ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {/* Contenu enfants par-dessus la vidéo */}
      {children && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  )
}










