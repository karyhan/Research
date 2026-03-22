'use client'

import { useState } from 'react'
import { Play, X } from 'lucide-react'
import { FadeIn } from '@/components/AnimatedStats'

interface VideoEmbedProps {
  videoId?: string
  videoUrl?: string
  title: string
  description?: string
  thumbnailUrl?: string
  className?: string
}

export function VideoEmbed({ 
  videoId, 
  videoUrl, 
  title, 
  description,
  thumbnailUrl,
  className = ''
}: VideoEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  
  // Default thumbnail or custom one
  const thumbnail = thumbnailUrl || (videoId 
    ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` 
    : '/video-placeholder.jpg')
  
  // Build embed URL
  const embedUrl = videoId 
    ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
    : videoUrl

  return (
    <FadeIn className={`relative overflow-hidden rounded-lg ${className}`} style={{ backgroundColor: '#2B1A0F' }}>
      {/* Video Container */}
      <div className="relative aspect-video">
        {!isPlaying ? (
          <>
            {/* Thumbnail */}
            <div 
              className="absolute inset-0 bg-cover bg-center cursor-pointer group"
              style={{ 
                backgroundImage: `url(${thumbnail})`,
                filter: 'sepia(20%) saturate(80%)'
              }}
              onClick={() => setIsPlaying(true)}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-300" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ 
                    backgroundColor: 'rgba(176,120,64,0.9)',
                    boxShadow: '0 8px 32px rgba(176,120,64,0.4)'
                  }}
                >
                  <Play className="w-8 h-8 ml-1" style={{ color: '#F5EFE0' }} />
                </div>
              </div>
              
              {/* Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.25rem', color: '#F5EFE0', marginBottom: '4px' }}>
                  {title}
                </p>
                {description && (
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', color: '#C9A882', letterSpacing: '0.05em' }}>
                    {description}
                  </p>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Close Button */}
            <button 
              onClick={() => setIsPlaying(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ backgroundColor: 'rgba(43,26,15,0.9)', color: '#F5EFE0' }}
            >
              <X className="w-5 h-5" />
            </button>
            
            {/* iframe */}
            <iframe
              src={embedUrl}
              title={title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </>
        )}
      </div>
    </FadeIn>
  )
}

// Placeholder component for when video is not yet added
export function VideoPlaceholder({ 
  title = 'Video Coming Soon',
  description = 'Video content will be added here'
}: { 
  title?: string
  description?: string 
}) {
  return (
    <FadeIn className="relative overflow-hidden rounded-lg aspect-video" style={{ backgroundColor: '#2B1A0F' }}>
      <div 
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")",
          opacity: 0.2
        }}
      />
      <div className="relative text-center p-8">
        <div 
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ 
            backgroundColor: 'rgba(176,120,64,0.3)',
            border: '2px dashed #B07840'
          }}
        >
          <Play className="w-8 h-8" style={{ color: '#B07840' }} />
        </div>
        <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.25rem', color: '#F5EFE0', marginBottom: '8px' }}>
          {title}
        </p>
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', color: '#C9A882', letterSpacing: '0.05em' }}>
          {description}
        </p>
      </div>
    </FadeIn>
  )
}
