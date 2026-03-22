'use client'

import { useScrollAnimation, useCountUp, useAnimatedProgress } from '@/hooks/useScrollAnimation'

// Animated Counter Component
export function AnimatedCounter({ 
  end, 
  duration = 1500, 
  suffix = '', 
  prefix = '',
  className = '',
  label = ''
}: { 
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
  label?: string
}) {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>()
  const count = useCountUp(end, duration, isVisible)

  return (
    <div ref={ref} className={`text-center ${className}`}>
      <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 400, lineHeight: 1, color: '#B07840' }}>
        {prefix}{count.toLocaleString()}{suffix}
      </p>
      {label && (
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C9A882', marginTop: '8px' }}>
          {label}
        </p>
      )}
    </div>
  )
}

// Animated Progress Ring
export function AnimatedRing({ 
  percentage, 
  size = 160,
  strokeWidth = 8,
  duration = 1500,
  label = '',
  color = '#B07840',
  bgColor = '#DDD0B5'
}: { 
  percentage: number
  size?: number
  strokeWidth?: number
  duration?: number
  label?: string
  color?: string
  bgColor?: string
}) {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>()
  const progress = useAnimatedProgress(percentage, duration, isVisible)
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div ref={ref} className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.5rem', fontWeight: 400, color: '#1E1208' }}>
          {Math.round(progress)}%
        </span>
        {label && (
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#7B4A2D' }}>
            {label}
          </span>
        )}
      </div>
    </div>
  )
}

// Animated Bar Chart
export function AnimatedBar({ 
  percentage, 
  height = 24,
  duration = 1500,
  label = '',
  showPercentage = true,
  color = '#B07840',
  bgColor = '#DDD0B5'
}: { 
  percentage: number
  height?: number
  duration?: number
  label?: string
  showPercentage?: boolean
  color?: string
  bgColor?: string
}) {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>()
  const progress = useAnimatedProgress(percentage, duration, isVisible)

  return (
    <div ref={ref}>
      {label && (
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#7B4A2D', marginBottom: '8px' }}>
          {label}
        </p>
      )}
      <div className="relative rounded-full overflow-hidden" style={{ height, backgroundColor: bgColor }}>
        <div 
          className="h-full rounded-full"
          style={{ 
            width: `${progress}%`, 
            backgroundColor: color,
            boxShadow: '0 2px 8px rgba(176,120,64,0.3)'
          }}
        />
        {showPercentage && (
          <span 
            className="absolute top-1/2 -translate-y-1/2"
            style={{ 
              left: `${Math.min(progress + 2, 85)}%`,
              fontFamily: "'DM Mono', monospace", 
              fontSize: '0.7rem', 
              fontWeight: 500,
              color: progress > 15 ? '#F5EFE0' : '#7B4A2D'
            }}
          >
            {Math.round(progress)}%
          </span>
        )}
      </div>
    </div>
  )
}

// Animated Timeline
export function AnimatedTimeline({ 
  years,
  duration = 1500,
  markers = []
}: { 
  years: string
  duration?: number
  markers?: { year: string; label: string }[]
}) {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>()
  const progress = useAnimatedProgress(100, duration, isVisible)

  return (
    <div ref={ref} className="relative py-8">
      <div className="relative h-2 rounded-full" style={{ backgroundColor: '#DDD0B5' }}>
        <div 
          className="h-full rounded-full"
          style={{ 
            width: `${progress}%`, 
            backgroundColor: '#B07840',
            boxShadow: '0 2px 8px rgba(176,120,64,0.3)'
          }}
        />
      </div>
      <div className="absolute top-0 left-0 right-0 flex justify-between">
        {markers.map((marker, i) => (
          <div key={i} className="flex flex-col items-center">
            <div 
              className="w-4 h-4 rounded-full border-2"
              style={{ 
                backgroundColor: progress >= (i / (markers.length - 1)) * 100 ? '#B07840' : '#F5EFE0',
                borderColor: '#B07840'
              }}
            />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: '#7B4A2D', marginTop: '4px' }}>
              {marker.year}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Fade In Wrapper
export function FadeIn({ 
  children, 
  delay = 0,
  className = ''
}: { 
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 })

  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{ 
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  )
}
