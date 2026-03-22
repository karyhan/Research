'use client'

import { useEffect, useRef, useState, useMemo } from 'react'

// ============================================
// RADAR CHART - Research Metrics
// ============================================
export function RadarChart({
  data,
  size = 280,
  strokeWidth = 2,
  title = '',
  subtitle = ''
}: {
  data: { label: string; value: number }[]
  size?: number
  strokeWidth?: number
  title?: string
  subtitle?: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure initial state is rendered before animating
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsVisible(true)
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const centerX = size / 2
  const centerY = size / 2
  const radius = size * 0.36
  const levels = 4
  const angleStep = (2 * Math.PI) / data.length

  const gridPolygons = useMemo(() => {
    const polygons = []
    for (let level = 1; level <= levels; level++) {
      const levelRadius = (radius / levels) * level
      const gridPoints = data.map((_, i) => {
        const angle = angleStep * i - Math.PI / 2
        return `${centerX + levelRadius * Math.cos(angle)},${centerY + levelRadius * Math.sin(angle)}`
      }).join(' ')
      polygons.push(gridPoints)
    }
    return polygons
  }, [data, angleStep, radius, centerX, centerY, levels])

  const axisLines = useMemo(() => {
    return data.map((_, i) => {
      const angle = angleStep * i - Math.PI / 2
      return {
        x2: centerX + radius * Math.cos(angle),
        y2: centerY + radius * Math.sin(angle)
      }
    })
  }, [data, angleStep, radius, centerX, centerY])

  const { pathData, points, labelPositions } = useMemo(() => {
    const pts = data.map((item, i) => {
      const angle = angleStep * i - Math.PI / 2
      const r = (item.value / 100) * radius
      return {
        x: centerX + r * Math.cos(angle),
        y: centerY + r * Math.sin(angle),
        label: item.label,
        value: item.value
      }
    })
    
    const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'
    
    const labels = data.map((item, i) => {
      const angle = angleStep * i - Math.PI / 2
      const labelRadius = radius + 35
      return {
        x: centerX + labelRadius * Math.cos(angle),
        y: centerY + labelRadius * Math.sin(angle),
        label: item.label,
        value: item.value
      }
    })
    
    return { pathData: path, points: pts, labelPositions: labels }
  }, [data, angleStep, radius, centerX, centerY])

  return (
    <div ref={ref} className="inline-block">
      {title && (
        <div className="text-center mb-6">
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', fontWeight: 400, color: '#F5EFE0', letterSpacing: '-0.01em' }}>{title}</p>
          {subtitle && <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D4A574', marginTop: '6px' }}>{subtitle}</p>}
        </div>
      )}
      <svg width={size + 60} height={size + 60} viewBox={`-30 -30 ${size + 60} ${size + 60}`}>
        <defs>
          <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B07840" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#7B4A2D" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {gridPolygons.map((points, i) => (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="rgba(245,239,224,0.2)"
            strokeWidth={1}
          />
        ))}
        
        {axisLines.map((line, i) => (
          <line key={i} x1={centerX} y1={centerY} x2={line.x2} y2={line.y2} stroke="rgba(245,239,224,0.25)" strokeWidth={1} />
        ))}
        
        <path
          d={pathData}
          fill="url(#radarGradient)"
          stroke="#B07840"
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.8s ease-out'
          }}
        />
        
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={5}
            fill="#2B1A0F"
            stroke="#B07840"
            strokeWidth={2}
            style={{
              opacity: isVisible ? 1 : 0,
              transition: `opacity 0.4s ease-out ${0.3 + i * 0.08}s`
            }}
          />
        ))}
        
        {labelPositions.map((lp, i) => (
          <text
            key={i}
            x={lp.x}
            y={lp.y}
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', fill: '#E8D5B8', textTransform: 'uppercase', letterSpacing: '0.08em' }}
          >
            <tspan x={lp.x} dy="-0.7em">{lp.label}</tspan>
            <tspan x={lp.x} dy="1.3em" style={{ fill: '#D4A574', fontWeight: 600, fontSize: '0.85rem' }}>{lp.value}%</tspan>
          </text>
        ))}
      </svg>
    </div>
  )
}

// ============================================
// COMPARISON CHART - Relationship Outcomes
// Clean, modern split visualization
// ============================================
export function DonutChart({
  data,
  size = 240,
  duration = 1500,
  title = '',
  subtitle = ''
}: {
  data: { label: string; value: number; color: string }[]
  size?: number
  strokeWidth?: number
  duration?: number
  title?: string
  subtitle?: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsVisible(true)
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const barWidth = 60
  const barHeight = 180
  const gap = 30

  return (
    <div ref={ref} className="inline-block">
      {title && (
        <div className="text-center mb-6">
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', fontWeight: 400, color: '#F5EFE0', letterSpacing: '-0.01em' }}>{title}</p>
          {subtitle && <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D4A574', marginTop: '6px' }}>{subtitle}</p>}
        </div>
      )}

      <div className="flex items-end justify-center gap-8">
        {data.map((item, i) => {
          const fillHeight = (item.value / 100) * barHeight
          const isHovered = activeIndex === i

          return (
            <div
              key={i}
              className="flex flex-col items-center"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Value above bar */}
              <div
                style={{
                  marginBottom: '12px',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                  transition: `opacity 0.4s ease ${0.2 + i * 0.15}s, transform 0.4s ease ${0.2 + i * 0.15}s`
                }}
              >
                <span style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '2.2rem',
                  fontWeight: 500,
                  color: isHovered ? '#F5EFE0' : item.color,
                  transition: 'color 0.2s ease'
                }}>
                  {item.value}%
                </span>
              </div>

              {/* Bar container */}
              <div
                style={{
                  width: barWidth,
                  height: barHeight,
                  backgroundColor: 'rgba(245,239,224,0.08)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                {/* Fill bar */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: isVisible ? fillHeight : 0,
                    background: `linear-gradient(180deg, ${item.color} 0%, ${item.color}cc 100%)`,
                    borderRadius: '8px',
                    transition: `height ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${i * 150}ms`,
                    boxShadow: isHovered ? `0 0 20px ${item.color}60` : 'none'
                  }}
                />

                {/* Decorative line */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: isVisible ? fillHeight - 1 : -1,
                    left: 0,
                    right: 0,
                    height: '3px',
                    backgroundColor: '#F5EFE0',
                    opacity: isVisible ? 0.8 : 0,
                    transition: `opacity 0.3s ease ${0.5 + i * 0.15}s`
                  }}
                />
              </div>

              {/* Label below bar */}
              <div
                style={{
                  marginTop: '16px',
                  textAlign: 'center',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                  transition: `opacity 0.4s ease ${0.4 + i * 0.15}s, transform 0.4s ease ${0.4 + i * 0.15}s`
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '3px',
                    backgroundColor: item.color,
                    margin: '0 auto 8px'
                  }}
                />
                <span style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.75rem',
                  color: isHovered ? '#F5EFE0' : '#E8D5B8',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  transition: 'color 0.2s ease'
                }}>
                  {item.label}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ============================================
// AREA CHART - Passion Intensity Timeline
// ============================================
export function AreaChart({
  data,
  width = 600,
  height = 280,
  duration = 1500,
  title = '',
  subtitle = '',
  peakLabel = ''
}: {
  data: { label: string; value: number }[]
  width?: number
  height?: number
  duration?: number
  title?: string
  subtitle?: string
  peakLabel?: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure initial state is rendered before animating
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsVisible(true)
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const padding = { top: 50, right: 50, bottom: 55, left: 55 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom
  const maxValue = 100

  const points = useMemo(() => {
    return data.map((item, i) => {
      const x = padding.left + (i / (data.length - 1)) * chartWidth
      const y = padding.top + chartHeight - ((item.value / maxValue) * chartHeight)
      return { x, y, label: item.label, value: item.value }
    })
  }, [data, padding, chartWidth, chartHeight])

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaPath = linePath + ` L ${points[points.length - 1]?.x || 0} ${padding.top + chartHeight} L ${padding.left} ${padding.top + chartHeight} Z`

  const gridLines = [0, 25, 50, 75, 100].map((value) => {
    const y = padding.top + chartHeight - (value / maxValue) * chartHeight
    return { y, value }
  })

  const peakIndex = Math.floor(data.length * 0.2)
  const peakPoint = points[peakIndex]

  const pathLength = 1000

  return (
    <div ref={ref} className="inline-block w-full">
      {title && (
        <div className="text-center mb-5">
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', fontWeight: 400, color: '#F5EFE0', letterSpacing: '-0.01em' }}>{title}</p>
          {subtitle && <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D4A574', marginTop: '6px' }}>{subtitle}</p>}
        </div>
      )}
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="areaGradientFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B07840" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#B07840" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#B07840" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A882" />
            <stop offset="50%" stopColor="#B07840" />
            <stop offset="100%" stopColor="#7B4A2D" />
          </linearGradient>
          <mask id="areaRevealMask">
            <rect
              x={padding.left}
              y={0}
              width={chartWidth}
              height={height}
              fill="white"
              style={{
                transform: isVisible ? 'translateX(0)' : `translateX(-${chartWidth}px)`,
                transition: `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`
              }}
            />
          </mask>
        </defs>

        {/* Grid */}
        {gridLines.map((line, i) => (
          <g key={i}>
            <line x1={padding.left} y1={line.y} x2={width - padding.right} y2={line.y} stroke="rgba(245,239,224,0.2)" strokeWidth={1} strokeDasharray={line.value === 50 ? "none" : "4,4"} />
            <text x={padding.left - 15} y={line.y + 4} textAnchor="end" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', fill: '#E8D5B8' }}>{line.value}%</text>
          </g>
        ))}

        {/* Animated Area and Line */}
        <g mask="url(#areaRevealMask)">
          <path d={areaPath} fill="url(#areaGradientFill)" />
          <path d={linePath} fill="none" stroke="url(#lineGradient)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Data points */}
        {points.map((p, i) => (
          <g 
            key={i} 
            onMouseEnter={() => setHoverIndex(i)} 
            onMouseLeave={() => setHoverIndex(null)} 
            style={{ cursor: 'pointer' }}
          >
            <circle 
              cx={p.x} 
              cy={p.y} 
              r={hoverIndex === i ? 6 : 4} 
              fill="#2B1A0F" 
              stroke="#B07840" 
              strokeWidth={2}
              style={{ 
                opacity: isVisible ? 1 : 0,
                transition: `opacity 0.3s ease ${0.3 + i * 0.05}s, r 0.15s ease` 
              }} 
            />
            {hoverIndex === i && (
              <g>
                <rect x={p.x - 35} y={p.y - 40} width={70} height={28} rx={4} fill="#2B1A0F" stroke="#B07840" strokeWidth={1} />
                <text x={p.x} y={p.y - 28} textAnchor="middle" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', fill: '#E8D5B8' }}>{p.label}</text>
                <text x={p.x} y={p.y - 18} textAnchor="middle" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.75rem', fill: '#F5EFE0', fontWeight: 500 }}>{p.value}%</text>
              </g>
            )}
          </g>
        ))}

        {/* X-axis labels */}
        {data.map((item, i) => {
          const x = padding.left + (i / (data.length - 1)) * chartWidth
          return (
            <text 
              key={i} 
              x={x} 
              y={height - 20} 
              textAnchor="middle" 
              style={{ 
                fontFamily: "'DM Mono', monospace", 
                fontSize: '0.55rem', 
                fill: '#C9A882', 
                letterSpacing: '0.02em',
                opacity: isVisible ? 1 : 0,
                transition: `opacity 0.3s ease ${0.5 + i * 0.03}s`
              }}
            >
              {item.label}
            </text>
          )
        })}

        {/* Peak marker */}
        {peakPoint && peakLabel && (
          <g style={{ opacity: isVisible ? 1 : 0, transition: `opacity 0.5s ease 0.8s` }}>
            <line x1={peakPoint.x} y1={padding.top - 10} x2={peakPoint.x} y2={padding.top + chartHeight} stroke="#B07840" strokeWidth={1.5} strokeDasharray="6,4" opacity={0.6} />
            <rect x={peakPoint.x - 45} y={padding.top - 35} width={90} height={22} rx={4} fill="#B07840" />
            <text x={peakPoint.x} y={padding.top - 20} textAnchor="middle" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.55rem', fill: '#F5EFE0', letterSpacing: '0.05em' }}>{peakLabel}</text>
          </g>
        )}
      </svg>
    </div>
  )
}

// ============================================
// HORIZONTAL BAR CHART - Advanced
// ============================================
export function HorizontalBarChart({
  data,
  width = 450,
  height = 300,
  duration = 1500,
  title = '',
  subtitle = ''
}: {
  data: { label: string; value: number; description?: string }[]
  width?: number
  height?: number
  duration?: number
  title?: string
  subtitle?: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure initial state is rendered before animating
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsVisible(true)
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const padding = { top: 30, right: 60, bottom: 20, left: 140 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom
  const barHeight = Math.min(28, (chartHeight / data.length) - 12)
  const maxValue = Math.max(...data.map(d => d.value))

  return (
    <div ref={ref} className="inline-block">
      {title && (
        <div className="text-center mb-5">
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', fontWeight: 400, color: '#F5EFE0', letterSpacing: '-0.01em' }}>{title}</p>
          {subtitle && <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D4A574', marginTop: '6px' }}>{subtitle}</p>}
        </div>
      )}
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id="barGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A882" />
            <stop offset="100%" stopColor="#B07840" />
          </linearGradient>
        </defs>

        {data.map((item, i) => {
          const barWidth = (item.value / maxValue) * chartWidth
          const y = padding.top + i * (chartHeight / data.length) + (chartHeight / data.length - barHeight) / 2
          const isHovered = hoverIndex === i

          return (
            <g 
              key={i} 
              onMouseEnter={() => setHoverIndex(i)} 
              onMouseLeave={() => setHoverIndex(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Background bar */}
              <rect x={padding.left} y={y} width={chartWidth} height={barHeight} rx={4} fill="rgba(245,239,224,0.12)" />
              
              {/* Animated bar */}
              <rect 
                x={padding.left} 
                y={y} 
                width={isVisible ? barWidth : 0} 
                height={barHeight} 
                rx={4} 
                fill="url(#barGradient)"
                style={{ transition: `width ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${i * 80}ms` }}
              />
              
              {/* Value label */}
              <text 
                x={padding.left + barWidth + 12} 
                y={y + barHeight / 2 + 4} 
                style={{ 
                  fontFamily: "'Playfair Display', Georgia, serif", 
                  fontSize: '0.85rem', 
                  fill: isHovered ? '#F5EFE0' : '#C9A882', 
                  fontWeight: 500,
                  opacity: isVisible ? 1 : 0,
                  transition: `opacity 0.3s ease ${0.3 + i * 0.05}s, fill 0.15s ease`
                }}
              >
                {item.value}%
              </text>
              
              {/* Label */}
              <text 
                x={padding.left - 12} 
                y={y + barHeight / 2 + 4} 
                textAnchor="end" 
                style={{ 
                  fontFamily: "'DM Mono', monospace", 
                  fontSize: '0.6rem', 
                  fill: isHovered ? '#F5EFE0' : '#C9A882', 
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                  transition: 'fill 0.15s ease'
                }}
              >
                {item.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// ============================================
// STAT CARD - Key Metrics Display
// ============================================
export function StatCard({
  value,
  label,
  suffix = '',
  prefix = '',
}: {
  value: number
  label: string
  suffix?: string
  prefix?: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure initial state is rendered before animating
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsVisible(true)
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return
    
    let startTime: number | null = null
    const duration = 1200
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4)
      setDisplayValue(Math.floor(eased * value))
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    requestAnimationFrame(animate)
  }, [isVisible, value])

  return (
    <div 
      ref={ref} 
      className="text-center p-5 rounded-lg" 
      style={{ 
        backgroundColor: 'rgba(245,239,224,0.04)', 
        border: '1px solid rgba(245,239,224,0.2)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease'
      }}
    >
      <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.8rem', fontWeight: 400, lineHeight: 1, color: '#F5EFE0', marginBottom: '8px' }}>
        {prefix}{displayValue.toLocaleString()}{suffix}
      </p>
      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#D4A574' }}>
        {label}
      </p>
    </div>
  )
}

// ============================================
// CIRCULAR PROGRESS - Advanced Ring
// ============================================
export function CircularProgress({
  percentage,
  size = 140,
  strokeWidth = 10,
  duration = 1500,
  label = '',
  sublabel = ''
}: {
  percentage: number
  size?: number
  strokeWidth?: number
  duration?: number
  label?: string
  sublabel?: string
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure initial state is rendered before animating
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsVisible(true)
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference
  const center = size / 2

  return (
    <div ref={ref} className="inline-flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A882" />
            <stop offset="100%" stopColor="#B07840" />
          </linearGradient>
        </defs>
        
        {/* Background ring */}
        <circle cx={center} cy={center} r={radius} fill="none" stroke="rgba(245,239,224,0.2)" strokeWidth={strokeWidth} />
        
        {/* Progress ring */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={isVisible ? strokeDashoffset : circumference}
          transform={`rotate(-90 ${center} ${center})`}
          style={{ transition: `stroke-dashoffset ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)` }}
        />
        
        {/* Center content */}
        <text 
          x={center} 
          y={center - 4} 
          textAnchor="middle" 
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2rem', fontWeight: 400, fill: '#F5EFE0' }}
        >
          {isVisible ? `${percentage}%` : '0%'}
        </text>
        {sublabel && (
          <text x={center} y={center + 18} textAnchor="middle" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', fill: '#D4A574' }}>
            {sublabel}
          </text>
        )}
      </svg>
      {label && (
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#E8D5B8', marginTop: '10px', textAlign: 'center', maxWidth: '120px', lineHeight: 1.4 }}>
          {label}
        </p>
      )}
    </div>
  )
}

// ============================================
// TIMELINE - Advanced Process Visualization
// ============================================
export function ProcessTimeline({
  steps,
  duration = 1800
}: {
  steps: { phase: string; title: string; desc: string; color: string }[]
  duration?: number
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure initial state is rendered before animating
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setIsVisible(true)
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="w-full">
      <div className="flex items-start justify-between relative">
        {/* Connecting line */}
        <div 
          className="absolute top-6 left-0 right-0 h-0.5" 
          style={{ 
            background: 'linear-gradient(90deg, #B07840 0%, #7B4A2D 50%, #4A2C1A 100%)', 
            transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
            transition: `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`
          }}
        />
        
        {steps.map((step, i) => {
          const delay = (duration / steps.length) * i
          return (
            <div 
              key={i} 
              className="flex-1 flex flex-col items-center relative"
              style={{ 
                opacity: isVisible ? 1 : 0.4,
                transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                transition: `opacity 0.4s ease ${delay}ms, transform 0.5s ease ${delay}ms`
              }}
            >
              {/* Circle */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center relative z-10"
                style={{
                  backgroundColor: isVisible ? step.color : 'transparent',
                  border: `2px solid ${step.color}`,
                  boxShadow: isVisible ? `0 0 15px ${step.color}30` : 'none',
                  transition: `background-color 0.4s ease ${delay + 200}ms, box-shadow 0.4s ease ${delay + 200}ms`
                }}
              >
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '0.65rem',
                    fontWeight: 500,
                    color: isVisible ? '#F5EFE0' : step.color,
                    transition: `color 0.3s ease ${delay + 200}ms`
                  }}
                >
                  {i + 1}
                </span>
              </div>
              
              {/* Content */}
              <div className="text-center mt-4 px-2">
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4A574', marginBottom: '6px', fontWeight: 600 }}>
                  {step.phase}
                </p>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.25rem', color: '#F5EFE0', marginBottom: '4px' }}>
                  {step.title}
                </p>
                <p style={{ fontSize: '0.9rem', color: '#C9A882' }}>
                  {step.desc}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
