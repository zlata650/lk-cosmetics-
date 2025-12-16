'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'

interface ShortVideoProps {
  videoSrc?: string
  posterSrc?: string
  title?: string
  description?: string
  className?: string
  sectionId?: string
}

export default function ShortVideo({
  videoSrc,
  posterSrc,
  title,
  description,
  className = '',
  sectionId = 'short-video'
}: ShortVideoProps) {
  const { t } = useTranslation()
  const finalTitle = title || t('shortVideo.title')
  const finalDescription = description || t('shortVideo.description')
  const [isVisible, setIsVisible] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // true quand la section est visible, false quand on en sort
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.35 }
    )

    const element = document.getElementById(sectionId)
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [sectionId])

  // Lecture automatique quand la section devient visible
  useEffect(() => {
    if (isVisible && videoRef.current) {
      // à chaque entrée dans la zone, on repart du début
      try {
        videoRef.current.currentTime = 0
      } catch {
        // certains navigateurs peuvent refuser le seek immédiat, on ignore
      }

      const playPromise = videoRef.current.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {
          // Certains navigateurs peuvent refuser l'autoplay, on ignore l'erreur silencieusement
        })
      }
    } else if (!isVisible && videoRef.current) {
      // quand on quitte la section, on met en pause pour éviter de jouer hors écran
      videoRef.current.pause()
    }
  }, [isVisible])

  return (
    <section 
      id={sectionId}
      className={`max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray ${className}`}
    >
      <div className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="mb-10 text-center max-w-2xl mx-auto">
          {finalTitle && (
            <h2 className="text-2xl md:text-3xl font-light text-dark-gray mb-4 tracking-tight">
              {finalTitle}
            </h2>
          )}
          {finalDescription && (
            <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
              {finalDescription}
            </p>
          )}
        </div>

        <div className="relative w-full max-w-4xl mx-auto">
          <div className="relative aspect-video bg-black overflow-hidden">
            {videoSrc ? (
              <>
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  poster={posterSrc}
                  muted
                  playsInline
                  onEnded={() => {
                    if (videoRef.current) {
                      // on s'assure de rester sur la dernière frame, sans relancer la lecture
                      videoRef.current.pause()
                      try {
                        const duration = videoRef.current.duration
                        if (!Number.isNaN(duration) && duration > 0) {
                          videoRef.current.currentTime = duration - 0.05
                        }
                      } catch {
                        // en cas d'erreur de seek, on garde simplement la dernière frame d'ended
                      }
                    }
                  }}
                >
                  <source src={videoSrc} type="video/mp4" />
                  <source src={videoSrc} type="video/webm" />
                </video>
                
                {/* Overlay subtil */}
                <div className="absolute inset-0 bg-black/10" />
              </>
            ) : posterSrc ? (
              <div className="relative w-full h-full">
                <Image
                  src={posterSrc}
                  alt={finalTitle || 'Video poster'}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 80vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="text-center">
                    <p className="text-xs text-white mb-2 tracking-wide">
                      Ajoutez la vidéo: /videos/short-video.mp4
                    </p>
                    <p className="text-[10px] text-white/80 tracking-wide">
                      Format recommandé: MP4, 30-60 secondes
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-off-white">
                <div className="text-center">
                  <p className="text-sm text-medium-gray mb-2 tracking-wide">
                    Ajoutez votre vidéo
                  </p>
                  <p className="text-xs text-medium-gray tracking-wide">
                    /videos/short-video.mp4
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

