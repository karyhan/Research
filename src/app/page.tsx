'use client'

import { useState, useEffect } from 'react'
import { ArrowUp, Menu, X, Brain, Heart, Users, Sparkles } from 'lucide-react'
import { FadeIn, AnimatedCounter, AnimatedRing, AnimatedBar } from '@/components/AnimatedStats'
import { RadarChart, DonutChart, AreaChart, HorizontalBarChart, StatCard, CircularProgress, ProcessTimeline } from '@/components/Charts'
import { ShaderHeroBackground } from '@/components/ShaderHeroBackground'
import { BlurFade } from '@/components/ui/blur-fade'
import { VideoEmbed } from '@/components/VideoEmbed'

interface Particle {
  width: number
  height: number
  left: number
  top: number
  duration: number
  delay: number
}

export default function Home() {
  const [preloaderVisible, setPreloaderVisible] = useState(true)
  const [preloaderWord, setPreloaderWord] = useState('')
  const [preloaderProgress, setPreloaderProgress] = useState(0)
  const [preloaderPhase, setPreloaderPhase] = useState<'entering' | 'active' | 'exiting'>('entering')
  const [progress, setProgress] = useState(0)
  const [activeChapter, setActiveChapter] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])

  const words = ['love', 'passion', 'desire', 'connection', 'curiosity', 'intimacy', 'mystery', 'longing']

  useEffect(() => {
    const generatedParticles = [...Array(20)].map(() => ({
      width: Math.random() * 4 + 2,
      height: Math.random() * 4 + 2,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 3
    }))
    setParticles(generatedParticles)
  }, [])

  useEffect(() => {
    let index = 0
    setPreloaderWord(words[0])
    setPreloaderPhase('active')
    
    const interval = setInterval(() => {
      index++
      if (index < words.length) {
        setPreloaderWord(words[index])
        setPreloaderProgress((index / words.length) * 100)
      } else {
        clearInterval(interval)
        setPreloaderPhase('exiting')
        setTimeout(() => setPreloaderVisible(false), 800)
      }
    }, 380)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docH = document.documentElement.scrollHeight - window.innerHeight
      setProgress((scrollTop / docH) * 100)

      const sections = ['chapter1', 'chapter2', 'chapter3', 'chapter4', 'chapter5']
      let current = ''
      sections.forEach(id => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 150) current = id
      })
      setActiveChapter(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll to top on page refresh
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileNavOpen(false)
  }

  return (
    <div className="min-h-screen relative" style={{ 
      backgroundColor: '#F5EFE0', 
      color: '#2B1A0F',
      fontFamily: "'Libre Baskerville', Georgia, serif",
      scrollBehavior: 'smooth'
    }}>
      {/* Primary Paper Texture Background */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        backgroundColor: '#F5EFE0',
        backgroundImage: `
          url("https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?w=1920&q=80"),
          url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.12'/%3E%3C/svg%3E"),
          linear-gradient(180deg, rgba(245,239,224,0) 0%, rgba(221,208,181,0.2) 50%, rgba(245,239,224,0) 100%)
        `,
        backgroundBlendMode: 'overlay, overlay, normal',
        backgroundSize: 'cover, 200px, 100%',
        opacity: 0.35,
        filter: 'sepia(20%)'
      }} />
      
      {/* Secondary Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9000]" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
        opacity: 0.7
      }} />

      {/* Dotted Halftone Pattern Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[1]" style={{
        backgroundImage: "radial-gradient(circle, rgba(75,74,66,0.04) 1px, transparent 1px)",
        backgroundSize: '6px 6px'
      }} />

      {/* Vignette Effect */}
      <div className="fixed inset-0 pointer-events-none z-[2]" style={{
        background: 'radial-gradient(ellipse at center, transparent 0%, rgba(221,208,181,0.25) 60%, rgba(199,168,130,0.2) 100%)'
      }} />

      {/* Paper Edge Effect */}
      <div className="fixed inset-0 pointer-events-none z-[3]" style={{
        boxShadow: 'inset 0 0 100px rgba(221,208,181,0.3), inset 0 0 200px rgba(199,168,130,0.1)'
      }} />

      {/* 3D Animated Preloader */}
      {preloaderVisible && (
        <div 
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{ 
            backgroundColor: '#2B1A0F',
            perspective: '1000px',
            transformStyle: 'preserve-3d'
          }}
        >
          <div 
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(176,120,64,0.15) 0%, transparent 70%)',
              transform: `translateZ(-100px) ${preloaderPhase === 'exiting' ? 'scale(1.5)' : 'scale(1)'}`,
              transition: 'transform 0.8s ease-in-out'
            }}
          />
          
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: p.width + 'px',
                height: p.height + 'px',
                backgroundColor: 'rgba(201,168,130,0.3)',
                left: p.left + '%',
                top: p.top + '%',
                animation: `float3d ${p.duration}s ease-in-out infinite`,
                animationDelay: `-${p.delay}s`,
                transform: 'translateZ(50px)'
              }}
            />
          ))}
          
          <div style={{ transformStyle: 'preserve-3d', transform: 'translateZ(100px)' }}>
            <span 
              className="block"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 'clamp(3.5rem, 12vw, 7rem)',
                color: '#F5EFE0',
                marginBottom: '28px',
                textShadow: '0 20px 40px rgba(0,0,0,0.3), 0 0 60px rgba(176,120,64,0.2)',
                transform: preloaderPhase === 'exiting' 
                  ? 'translateZ(-200px) rotateX(15deg)' 
                  : preloaderPhase === 'entering'
                    ? 'translateZ(50px) scale(0.9)'
                    : 'translateZ(100px)',
                opacity: preloaderPhase === 'exiting' ? 0 : 1,
                transition: 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                animation: 'wordPulse 2s ease-in-out infinite'
              }}
            >
              {preloaderWord}
            </span>
          </div>
          
          <span 
            className="relative z-10"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '0.85rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#F5EFE0',
              marginBottom: '32px',
              transform: 'translateZ(50px)',
              opacity: preloaderPhase === 'exiting' ? 0 : 1,
              transition: 'opacity 0.4s ease'
            }}
          >
            PR3 Research Study — Kyle Sy
          </span>
          
          <div 
            className="relative overflow-hidden rounded-full"
            style={{ 
              width: '180px', 
              height: '4px', 
              backgroundColor: '#4A2C1A',
              transform: 'translateZ(30px)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
            }}
          >
            <div 
              className="h-full rounded-full transition-all duration-200"
              style={{ 
                backgroundColor: '#B07840',
                width: `${preloaderProgress}%`,
                boxShadow: '0 0 20px rgba(176,120,64,0.5)'
              }} 
            />
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 h-1.5 z-[8000]" style={{ 
        backgroundColor: '#B07840', 
        width: `${progress}%`,
        boxShadow: '0 0 10px rgba(176,120,64,0.5)'
      }} />

      {/* Header */}
      <header className="sticky top-0 z-[700] border-b backdrop-blur-md" style={{ backgroundColor: 'rgba(245, 239, 224, 0.92)', borderColor: '#DDD0B5', height: '70px' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12 h-full flex items-center justify-between">
          <div className="flex-shrink-0">
            <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.4rem', color: '#1E1208', letterSpacing: '-0.01em' }}>
              Why We Fall Out of Love
            </span>
            <span className="hidden sm:block mt-0.5" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F5EFE0' }}>
              Inquiries, Investigations & Immersion
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-3">
            {['Ch.1', 'Ch.2', 'Ch.3', 'Ch.4', 'Ch.5'].map((ch, i) => {
              const ids = ['chapter1', 'chapter2', 'chapter3', 'chapter4', 'chapter5']
              return (
                <button
                  key={ch}
                  onClick={() => scrollToChapter(ids[i])}
                  className="px-5 py-2.5 rounded transition-all duration-300"
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: activeChapter === ids[i] ? '#F5EFE0' : '#7B4A2D',
                    backgroundColor: activeChapter === ids[i] ? '#2B1A0F' : 'transparent',
                    transform: activeChapter === ids[i] ? 'translateZ(10px)' : 'translateZ(0)',
                    boxShadow: activeChapter === ids[i] ? '0 4px 15px rgba(43,26,15,0.3)' : 'none'
                  }}
                >
                  {ch}
                </button>
              )
            })}
          </nav>

          <button className="md:hidden p-2" onClick={() => setMobileNavOpen(!mobileNavOpen)}>
            {mobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t px-6 py-5 space-y-3" style={{ backgroundColor: '#2B1A0F', borderColor: '#B07840' }}>
            {[
              { id: 'chapter1', label: 'Ch.1 — Introduction' },
              { id: 'chapter2', label: 'Ch.2 — Literature Review' },
              { id: 'chapter3', label: 'Ch.3 — Methodology' },
              { id: 'chapter4', label: 'Ch.4 — Findings' },
              { id: 'chapter5', label: 'Ch.5 — Conclusions' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => scrollToChapter(item.id)}
                className="block w-full text-left px-5 py-3 rounded"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#F5EFE0' }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <ShaderHeroBackground className="relative z-10 min-h-[85vh] flex items-center border-b" style={{ borderColor: 'rgba(245,239,224,0.15)' }}>
        {/* Overhauled Corner Brackets */}
        {/* Top Left Bracket */}
        <div className="absolute top-6 left-6 sm:top-10 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px" style={{ background: 'linear-gradient(90deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute top-0 left-0 w-px h-full" style={{ background: 'linear-gradient(180deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute top-0 left-0 w-2 h-2" style={{ borderLeft: '2px solid rgba(176,120,64,0.9)', borderTop: '2px solid rgba(176,120,64,0.9)' }} />
        </div>

        {/* Top Right Bracket */}
        <div className="absolute top-6 right-6 sm:top-10 sm:right-10 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-px" style={{ background: 'linear-gradient(270deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute top-0 right-0 w-px h-full" style={{ background: 'linear-gradient(180deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute top-0 right-0 w-2 h-2" style={{ borderRight: '2px solid rgba(176,120,64,0.9)', borderTop: '2px solid rgba(176,120,64,0.9)' }} />
        </div>

        {/* Bottom Left Bracket */}
        <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: 'linear-gradient(90deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute bottom-0 left-0 w-px h-full" style={{ background: 'linear-gradient(0deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute bottom-0 left-0 w-2 h-2" style={{ borderLeft: '2px solid rgba(176,120,64,0.9)', borderBottom: '2px solid rgba(176,120,64,0.9)' }} />
        </div>

        {/* Bottom Right Bracket */}
        <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-full h-px" style={{ background: 'linear-gradient(270deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute bottom-0 right-0 w-px h-full" style={{ background: 'linear-gradient(0deg, rgba(176,120,64,0.8) 0%, rgba(176,120,64,0) 100%)' }} />
          <div className="absolute bottom-0 right-0 w-2 h-2" style={{ borderRight: '2px solid rgba(176,120,64,0.9)', borderBottom: '2px solid rgba(176,120,64,0.9)' }} />
        </div>

        {/* PR3 Research Badge - Top Right */}
        <div className="absolute top-8 right-8 sm:top-12 sm:right-12">
          <span
            className="px-4 py-2 rounded text-xs tracking-widest"
            style={{
              fontFamily: "'DM Mono', monospace",
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(245,239,224,0.8)',
              border: '1px solid rgba(245,239,224,0.25)',
              backgroundColor: 'rgba(43,26,15,0.5)',
              textShadow: '0 2px 8px rgba(0,0,0,0.4)'
            }}
          >
            PR3 Research
          </span>
        </div>

        {/* Main Content */}
        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-px" style={{ backgroundColor: 'rgba(176,120,64,0.6)' }} />
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.7rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'rgba(201,168,130,0.95)',
                textShadow: '0 2px 10px rgba(0,0,0,0.5)'
              }}
            >
              The Science of Love
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(3rem, 8vw, 5.5rem)',
              fontWeight: 400,
              lineHeight: 1.05,
              color: '#F5EFE0',
              marginBottom: '20px',
              letterSpacing: '-0.02em',
              textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)'
            }}
          >
            Why We Fall<br/>
            <span style={{ fontStyle: 'italic', color: '#F5EFE0', textShadow: '0 4px 20px rgba(176,120,64,0.4), 0 2px 8px rgba(0,0,0,0.3)' }}>Out of Love</span>
            <span style={{ color: 'rgba(176,120,64,0.7)' }}>.</span>
          </h1>

          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(201,168,130,0.9)',
              maxWidth: '500px',
              marginBottom: '48px',
              lineHeight: 1.8,
              textShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}
          >
            Inquiries, Investigations & Immersion
          </p>

          {/* Author Info with Avatar */}
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                border: '1px solid rgba(245,239,224,0.35)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
              }}
            >
              <span
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.85rem',
                  color: 'rgba(245,239,224,0.9)',
                  fontWeight: 500,
                  textShadow: '0 2px 6px rgba(0,0,0,0.4)'
                }}
              >
                KS
              </span>
            </div>
            <div>
              <p
                style={{
                  fontWeight: 500,
                  fontSize: '1rem',
                  color: '#F5EFE0',
                  fontFamily: "'Playfair Display', Georgia, serif",
                  textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                }}
              >
                Kyle Sy
              </p>
            </div>
          </div>
        </div>
      </ShaderHeroBackground>

      {/* Chapter 1 Divider */}
      <div id="chapter1" className="relative z-10 overflow-hidden" style={{ backgroundColor: '#2B1A0F', padding: '56px 48px 64px' }}>
        <div className="absolute inset-0 pointer-events-none opacity-25" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
        }} />
        <div className="max-w-[1000px] mx-auto relative">
          <BlurFade delay={0} inView>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F5EFE0', marginBottom: '16px' }}>
              Chapter 01
            </p>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 400,
              color: '#F5EFE0',
              lineHeight: 1.08,
              letterSpacing: '-0.01em'
            }}>
              Introduction<span style={{ fontStyle: 'italic', color: '#B07840' }}>.</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <p style={{ fontSize: '1.15rem', color: '#F5EFE0', marginTop: '16px', maxWidth: '600px', lineHeight: 1.7 }}>
              Background, frameworks, problem, hypothesis, scope, significance, and definition of terms.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* Section: Background */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 01 — Background of the Study
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
        
        <BlurFade delay={0.05} inView>
          <h3 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
            fontWeight: 400,
            color: '#1E1208',
            lineHeight: 1.15,
            marginBottom: '32px',
            letterSpacing: '-0.01em'
          }}>
            Background of the Study
          </h3>
        </BlurFade>

        <div style={{ fontSize: '1.25rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '40px' }}>
          <BlurFade delay={0.1} inView>
            <p style={{ marginBottom: '1.3em' }}>
              Love is perhaps the most profound and sought-after human experience. Across cultures and throughout history, individuals have pursued romantic love with an intensity that rivals any other human endeavor. Yet for many who find it, <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>something quietly goes wrong.</span> The passionate feelings that once seemed permanent begin to fade, often replaced by a comfortable but emotionally distant coexistence that neither partner fully understands and neither knows how to reverse.
            </p>
          </BlurFade>
          <BlurFade delay={0.12} inView>
            <p style={{ marginBottom: '1.3em' }}>
              This study does not ask whether passion fades. For most couples, it does. The question is why it follows such predictable patterns, why the conventional responses to it so consistently fail, and whether it is reversible: not through effort alone, but through a fundamental rethinking of what desire actually requires.
            </p>
          </BlurFade>
          <BlurFade delay={0.15} inView>
            <p style={{ marginBottom: '1.3em' }}>
              <strong>The Philippine Context:</strong> The Philippines stands as <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>one of only two countries in the world without a divorce law</span> (the other being Vatican City). According to the 2020 PSA Census, approximately <strong>1.6 million Filipinos</strong> are listed as annulled, separated, or divorced. Recent PSA estimates put this figure at approximately <strong>2.18 million</strong> as of 2024. A 2022 Social Weather Stations survey found that <strong>50% of Filipino adults</strong> support divorce legalization. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>The Absolute Divorce Bill passed the Philippine House of Representatives in June 2024.</span> Annulment costs range from <strong>P130,000 to P725,000+</strong>, approximately 10 to 20 months&apos; salary for the average Filipino worker earning P17,000 to P22,000 monthly.
            </p>
          </BlurFade>
          <BlurFade delay={0.18} inView>
            <p style={{ marginBottom: '1.3em' }}>
              <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Thirty-three percent of Filipino marriages end in separation</span> despite the absence of any legal divorce pathway. The passion already left. The marriage has nowhere to go.
            </p>
          </BlurFade>
        </div>

        {/* Key Research Finding - Helen Fisher */}
        <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '64px 52px 56px', marginBottom: '40px', borderRadius: '4px' }}>
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=1920&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.18,
              filter: 'sepia(30%) saturate(80%)'
            }}
          />
          <div className="absolute inset-0 pointer-events-none opacity-25" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "radial-gradient(circle, rgba(245,239,224,0.03) 1px, transparent 1px)",
            backgroundSize: '4px 4px'
          }} />
          
          <BlurFade delay={0} inView>
            <p className="relative" style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(5rem, 14vw, 9rem)',
              fontWeight: 400,
              lineHeight: 1,
              color: '#F5EFE0',
              marginBottom: '18px',
              textShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}>
              12-18<span style={{ fontSize: '0.4em', color: '#B07840' }}>mo</span>
            </p>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <p className="relative" style={{ fontSize: '1.35rem', color: '#F5EFE0', maxWidth: '550px', lineHeight: 1.75, marginBottom: '24px' }}>
              <strong style={{ color: '#B07840' }}>12 to 18 months</strong> is the typical duration of passionate love, according to Fisher&apos;s fMRI (functional Magnetic Resonance Imaging) research.
            </p>
          </BlurFade>
          <BlurFade delay={0.07} inView>
            <p className="relative" style={{ fontSize: '1.15rem', color: '#F5EFE0', maxWidth: '550px', lineHeight: 1.75, marginBottom: '24px' }}>
              Fisher&apos;s studies reveal that passionate love activates the same dopamine-rich brain regions as cocaine: specifically the ventral tegmental area (VTA) and caudate nucleus. Romantic love is not merely an emotion. It is a motivational state, driven by the same reward-seeking neurological circuitry that underlies addiction. The brain adapts to it the same way it adapts to anything repeated: the intensity diminishes. This is biological tolerance, not personal failure.
            </p>
          </BlurFade>
          
          {/* Passion Timeline Visualization */}
          <FadeIn delay={200}>
            <div className="relative mb-6" style={{ backgroundColor: 'rgba(245,239,224,0.04)', padding: '20px 24px', borderRadius: '4px' }}>
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '1rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '16px' }}>Passion Intensity Over Time</p>
              </BlurFade>
              <div className="flex items-end gap-2 h-16">
                {[100, 95, 85, 70, 55, 40, 30, 25, 22, 20, 18, 15].map((height, i) => (
                  <div 
                    key={i}
                    className="flex-1 rounded-t transition-all duration-500"
                    style={{ 
                      height: `${height}%`,
                      backgroundColor: i < 3 ? '#B07840' : i < 6 ? '#7B4A2D' : '#4A2C1A',
                      opacity: 0.7 + (i * 0.025),
                      animationDelay: `${i * 100}ms`
                    }}
                  />
                ))}
              </div>
              <BlurFade delay={0.05} inView>
                <div className="flex justify-between mt-2" style={{ fontSize: '0.9rem', color: '#C9A882', fontFamily: "'DM Mono', monospace" }}>
                  <span>0 mo</span>
                  <span style={{ color: '#F5EFE0', fontWeight: 500 }}>12-18 mo</span>
                  <span>3+ years</span>
                </div>
              </BlurFade>
            </div>
          </FadeIn>
          
          <BlurFade delay={0.1} inView>
            <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C9A882', marginBottom: '36px' }}>
              <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Biological tolerance,</span> not personal failure.
            </p>
          </BlurFade>
          <div className="relative" style={{ backgroundColor: 'rgba(245,239,224,0.06)', border: '1px solid rgba(245,239,224,0.1)', padding: '28px 32px', borderRadius: '4px' }}>
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '10px' }}>Source</p>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', marginBottom: '20px' }}>Fisher, H., Aron, A., & Brown, L.L. (2005). Romantic love: An fMRI study of a neural mechanism for mate choice. <em>Journal of Comparative Neurology</em>, 493(1), 58-62.</p>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8 }}>
                Note: The 2005 fMRI study examined 17 participants. The figure of 37 countries appears in Fisher&apos;s separate anthropological work.
              </p>
            </BlurFade>
          </div>
        </div>

        {/* Acevedo & Aron Finding */}
        <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '52px 48px 48px', marginBottom: '40px', borderRadius: '4px' }}>
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=1920&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.12,
              filter: 'sepia(25%) saturate(60%)'
            }}
          />
          <div className="absolute inset-0 pointer-events-none opacity-18" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <BlurFade delay={0} inView>
            <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
              Dispelling the Myth
            </span>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.5rem', lineHeight: 1.65, color: '#F5EFE0', marginBottom: '24px' }}>
              &quot;Contrary to popular belief, romantic love <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>can exist in long-term relationships.</span> Intensity may decline, but passionate love does not inevitably fade.&quot;
            </p>
          </BlurFade>
          <div className="relative flex items-center gap-6 mt-6">
            <div className="text-center px-6 py-4 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <BlurFade delay={0.1} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.4rem', color: '#B07840' }}>25</p>
              </BlurFade>
              <BlurFade delay={0.15} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F5EFE0' }}>studies reviewed</p>
              </BlurFade>
            </div>
            <div className="text-center px-6 py-4 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <BlurFade delay={0.1} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.4rem', color: '#B07840' }}>6,070</p>
              </BlurFade>
              <BlurFade delay={0.15} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F5EFE0' }}>individuals studied</p>
              </BlurFade>
            </div>
          </div>
          <BlurFade delay={0.18} inView>
            <p className="relative" style={{ fontSize: '1rem', color: '#C9A882', maxWidth: '550px', lineHeight: 1.75, marginTop: '16px' }}>
              The headline is not that passion always dies. It is that for most couples it will, unless they understand the mechanisms involved and respond in ways that are often counterintuitive.
            </p>
          </BlurFade>
          <BlurFade delay={0.2} inView>
            <p className="relative" style={{ fontSize: '1.05rem', color: '#F5EFE0', marginTop: '20px' }}>
              <strong>Acevedo, B.P. & Aron, A. (2009).</strong> Does a long-term relationship kill romantic love? <em>Review of General Psychology</em>, 13(1), 59-65.
            </p>
          </BlurFade>
        </div>

        {/* Central Question */}
        <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '40px', borderRadius: '0 4px 4px 0' }}>
          <div className="absolute inset-0 pointer-events-none opacity-15" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <BlurFade delay={0} inView>
            <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
              The Central Question
            </span>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.5rem', lineHeight: 1.65, color: '#1E1208' }}>
              &quot;Remember the moment you fell in love. The electricity. The certainty. That feeling that you had finally found your person. Now be honest: where did that feeling go?&quot;
            </p>
          </BlurFade>
        </div>
        </div>
      </section>

      {/* Section: Theoretical Framework */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 01 — Theoretical Framework
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
        
        <BlurFade delay={0.05} inView>
          <h3 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
            fontWeight: 400,
            color: '#1E1208',
            lineHeight: 1.15,
            marginBottom: '32px',
            letterSpacing: '-0.01em'
          }}>
            Theoretical Framework
          </h3>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <p style={{ fontSize: '1.25rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '36px' }}>
            This study is grounded in four theoretical perspectives that address different dimensions of passion decline. These are analytical lenses: well-supported frameworks used to interpret the data, not universal laws.
          </p>
        </BlurFade>

        {/* Helen Fisher Card */}
        <BlurFade delay={0.15} inView>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.55rem', fontWeight: 500, color: '#1E1208', margin: '2.4em 0 1em', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Brain className="w-6 h-6" style={{ color: '#B07840' }} />
            Biological Framework
          </p>
        </BlurFade>
        
        <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
          <div className="absolute inset-0 pointer-events-none opacity-15" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <div className="flex justify-between items-start gap-5 mb-5 relative">
            <div>
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500, fontSize: '1.25rem', color: '#1E1208' }}>Dr. Helen Fisher</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.1em', color: '#1E1208', marginTop: '6px' }}>Rutgers University, Biological Anthropologist</p>
              </BlurFade>
              <BlurFade delay={0.1} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.68rem', letterSpacing: '0.08em', color: '#B07840', marginTop: '4px' }}>Chief Scientific Advisor, Match.com</p>
              </BlurFade>
            </div>
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.8rem', color: '#7B4A2D' }}>2005</p>
            </BlurFade>
          </div>
          <BlurFade delay={0.15} inView>
            <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '20px' }}>
              Romantic love is not primarily an emotion. It is a <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>motivational state powered by dopamine.</span> The brain&apos;s reward system habituates to any repeated stimulus over time, and the neurochemical intensity of early love is not exempt from this process. What feels like falling out of love is, at the neurological level, the same as building a tolerance.
            </p>
          </BlurFade>
          <div className="relative mt-6 p-5 rounded" style={{ backgroundColor: 'rgba(176,120,64,0.1)' }}>
            <BlurFade delay={0.25} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#1E1208', marginBottom: '8px' }}>The Implication</p>
            </BlurFade>
            <BlurFade delay={0.3} inView>
              <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75 }}>
                Passion cannot be preserved by loving someone harder. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>The biology must be directly counteracted through deliberate behavior.</span>
              </p>
            </BlurFade>
          </div>
        </div>

        {/* Robert Firestone Card */}
        <BlurFade delay={0} inView>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.55rem', fontWeight: 500, color: '#1E1208', margin: '2.4em 0 1em', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Heart className="w-6 h-6" style={{ color: '#B07840' }} />
            Psychological Framework
          </p>
        </BlurFade>

        <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
          <div className="absolute inset-0 pointer-events-none opacity-15" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <div className="flex justify-between items-start gap-5 mb-5 relative">
            <div>
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500, fontSize: '1.25rem', color: '#1E1208' }}>Dr. Robert Firestone</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.1em', color: '#1E1208', marginTop: '6px' }}>Glendon Association, Clinical Psychologist</p>
              </BlurFade>
            </div>
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.8rem', color: '#7B4A2D' }}>1985</p>
            </BlurFade>
          </div>
          <BlurFade delay={0.1} inView>
            <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
              Firestone identified the <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Fantasy Bond</span> as a psychological defense mechanism in which couples replace real, vulnerable engagement with an illusion of closeness. As the relationship matures, partners unconsciously substitute the form of connection for its substance, maintaining routines, shared language, and surface affection while genuine emotional curiosity quietly disappears.
            </p>
          </BlurFade>
          <BlurFade delay={0.15} inView>
            <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
              The Fantasy Bond does not feel like deterioration. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>It feels like comfort.</span> That is precisely what makes it destructive.
            </p>
          </BlurFade>
        </div>

        {/* Fantasy Bond Definition Box */}
        <div className="relative overflow-hidden" style={{ backgroundColor: '#DDD0B5', padding: '40px 40px 36px', marginBottom: '32px', borderTop: '4px solid #7B4A2D' }}>
          <div className="absolute inset-0 pointer-events-none opacity-18" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <BlurFade delay={0} inView>
            <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#1E1208', marginBottom: '12px' }}>Core Concept</p>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.9rem', color: '#1E1208', marginBottom: '16px', letterSpacing: '-0.01em' }}>Fantasy Bond</p>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
              A psychological defense mechanism where couples replace real, curious engagement with an illusion of fusion. You trade passion for safety. You gain comfort but lose the feeling of being truly seen.
            </p>
          </BlurFade>
          <BlurFade delay={0.15} inView>
            <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.9rem', letterSpacing: '0.08em', color: '#1E1208' }}>
              In plain terms: <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>confusing comfort with connection</span>.
            </p>
          </BlurFade>
        </div>

        {/* Esther Perel Card */}
        <BlurFade delay={0} inView>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.55rem', fontWeight: 500, color: '#1E1208', margin: '2.4em 0 1em', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Users className="w-6 h-6" style={{ color: '#B07840' }} />
            Relational Framework
          </p>
        </BlurFade>

        <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
          <div className="absolute inset-0 pointer-events-none opacity-15" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <div className="flex justify-between items-start gap-5 mb-5 relative">
            <div>
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500, fontSize: '1.25rem', color: '#1E1208' }}>Dr. Esther Perel</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.1em', color: '#1E1208', marginTop: '6px' }}>Psychotherapist, Author of &quot;Mating in Captivity&quot;</p>
              </BlurFade>
              <BlurFade delay={0.1} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.68rem', letterSpacing: '0.08em', color: '#B07840', marginTop: '4px' }}>TED Talk: 5+ million views</p>
              </BlurFade>
            </div>
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.8rem', color: '#7B4A2D' }}>2006</p>
            </BlurFade>
          </div>
          <BlurFade delay={0.15} inView>
            <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '20px' }}>
              Perel identified the fundamental structural paradox at the center of long-term relationships: <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>the conditions that build love (familiarity, predictability, safety, reliability) are the exact conditions that extinguish desire.</span> Security and desire do not naturally coexist. They exist in permanent tension that must be actively managed.
            </p>
          </BlurFade>
          <BlurFade delay={0.2} inView>
            <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
              <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>The implication:</span> Closeness is not the solution to fading passion. In many cases, it is the cause.
            </p>
          </BlurFade>
        </div>

        {/* Self-Expansion Theory */}
        <BlurFade delay={0} inView>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.55rem', fontWeight: 500, color: '#1E1208', margin: '2.4em 0 1em', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Sparkles className="w-6 h-6" style={{ color: '#B07840' }} />
            Self-Expansion Theory
          </p>
        </BlurFade>

        <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
          <div className="absolute inset-0 pointer-events-none opacity-15" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <div className="flex justify-between items-start gap-5 mb-5 relative">
            <div>
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500, fontSize: '1.25rem', color: '#1E1208' }}>Arthur Aron & Elaine Aron</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.1em', color: '#1E1208', marginTop: '6px' }}>State University of New York, Social Psychologists</p>
              </BlurFade>
            </div>
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.8rem', color: '#F5EFE0' }}>1996</p>
            </BlurFade>
          </div>
          <BlurFade delay={0.1} inView>
              <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                Self-Expansion Theory proposes that humans have a fundamental motivation to expand their sense of self. In relationships, we expand by incorporating aspects of our partner into our self-concept. <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Seeking novel experiences together</span> sustains passion because it provides ongoing opportunities for self-expansion. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>When relationships become routine, the expansion stops, and passion declines.</span>
              </p>
          </BlurFade>
        </div>
      </div>
    </section>

      {/* Section: Conceptual Framework */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 01 — Conceptual Framework
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
          
          <BlurFade delay={0.05} inView>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 400,
              color: '#1E1208',
              lineHeight: 1.15,
              marginBottom: '20px',
              letterSpacing: '-0.01em'
            }}>
              Conceptual Framework
            </h3>
          </BlurFade>

          <BlurFade delay={0.08} inView>
            <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '36px' }}>
              This study examines how passion declines through measurable variables and identifies intervention points where restoration is possible.
            </p>
          </BlurFade>

          {/* Independent Variables */}
          <BlurFade delay={0.1} inView>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.35rem', fontWeight: 500, color: '#1E1208', marginBottom: '16px' }}>
              Independent Variables
            </p>
          </BlurFade>
          
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '36px 40px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0.12} inView>
              <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '12px' }}>The Inputs</p>
            </BlurFade>
            <BlurFade delay={0.15} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Time Together</span> — The cumulative duration of the relationship, during which familiarity naturally increases.
              </p>
            </BlurFade>
            <BlurFade delay={0.18} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Familiarity & Routine</span> — The establishment of predictable patterns that, while comfortable, reduce novelty.
              </p>
            </BlurFade>
            <BlurFade delay={0.21} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9 }}>
                <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Safety & Security</span> — The emotional stability that paradoxically extinguishes the uncertainty desire requires.
              </p>
            </BlurFade>
          </div>

          {/* Mediating Variables */}
          <BlurFade delay={0.24} inView>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.35rem', fontWeight: 500, color: '#1E1208', marginBottom: '16px' }}>
              Mediating Variables
            </p>
          </BlurFade>
          
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '36px 40px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0.26} inView>
              <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#7B4A2D', marginBottom: '12px' }}>The Mechanisms</p>
            </BlurFade>
            <BlurFade delay={0.28} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Biological Tolerance</span> — The brain&apos;s dopamine adaptation to repeated romantic stimuli, reducing intensity over time <span style={{ color: '#B07840' }}>(Fisher, 2005)</span>.
              </p>
            </BlurFade>
            <BlurFade delay={0.3} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Fantasy Bond Formation</span> — The unconscious replacement of genuine engagement with an illusion of closeness <span style={{ color: '#B07840' }}>(Firestone, 1985)</span>.
              </p>
            </BlurFade>
            <BlurFade delay={0.32} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9 }}>
                <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Loss of Curiosity</span> — The gradual cessation of genuine interest in the partner&apos;s inner world.
              </p>
            </BlurFade>
          </div>

          {/* Dependent Variables */}
          <BlurFade delay={0.34} inView>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.35rem', fontWeight: 500, color: '#1E1208', marginBottom: '16px' }}>
              Dependent Variables
            </p>
          </BlurFade>
          
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '36px 40px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0.36} inView>
              <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '12px' }}>The Outcomes</p>
            </BlurFade>
            <BlurFade delay={0.38} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Passion Level</span> — The measurable intensity of romantic feelings and emotional engagement.
              </p>
            </BlurFade>
            <BlurFade delay={0.4} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Desire</span> — Sexual and emotional longing for one&apos;s partner.
              </p>
            </BlurFade>
            <BlurFade delay={0.42} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.9 }}>
                <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Intimacy</span> — The depth of emotional connection and vulnerability.
              </p>
            </BlurFade>
          </div>

          {/* Intervention Variables */}
          <BlurFade delay={0.44} inView>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.35rem', fontWeight: 500, color: '#1E1208', marginBottom: '16px' }}>
              Intervention Variables
            </p>
          </BlurFade>
          
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', padding: '40px', marginBottom: '32px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-18" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0.46} inView>
              <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '16px' }}>The Restoration</p>
            </BlurFade>
            <BlurFade delay={0.48} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#F5EFE0', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#B07840', color: '#2B1A0F', padding: '2px 6px', borderRadius: '2px' }}>Novel Experiences</span> — New shared activities that reintroduce uncertainty and excitement.
              </p>
            </BlurFade>
            <BlurFade delay={0.5} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#F5EFE0', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#B07840', color: '#2B1A0F', padding: '2px 6px', borderRadius: '2px' }}>Psychological Distance</span> — Maintaining separate identities and mystery <span style={{ color: '#C9A882' }}>(Perel, 2006)</span>.
              </p>
            </BlurFade>
            <BlurFade delay={0.52} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#F5EFE0', lineHeight: 1.9, marginBottom: '12px' }}>
                <span style={{ backgroundColor: '#B07840', color: '#2B1A0F', padding: '2px 6px', borderRadius: '2px' }}>Separate Identities</span> — Preserving individual pursuits and self-concept.
              </p>
            </BlurFade>
            <BlurFade delay={0.54} inView>
              <p className="relative" style={{ fontSize: '1.1rem', color: '#F5EFE0', lineHeight: 1.9 }}>
                <span style={{ backgroundColor: '#B07840', color: '#2B1A0F', padding: '2px 6px', borderRadius: '2px' }}>Conscious Curiosity</span> — Deliberate effort to remain interested in the partner&apos;s evolving self.
              </p>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Section: Scope and Delimitation */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 01 — Scope and Delimitation
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
          
          <BlurFade delay={0.05} inView>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 400,
              color: '#1E1208',
              lineHeight: 1.15,
              marginBottom: '32px',
              letterSpacing: '-0.01em'
            }}>
              Scope and Delimitation
            </h3>
          </BlurFade>

          {/* Scope Card */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '24px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0.1} inView>
              <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '16px' }}>Scope of the Study</p>
            </BlurFade>
            <BlurFade delay={0.15} inView>
              <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                This research focuses on <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>heterosexual romantic relationships</span> in the Philippine context, specifically examining couples who have been together for a minimum of <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>three years</span>. The study explores passion decline through the lived experiences of individuals who have personally experienced this gradual erosion of romantic intensity.
              </p>
            </BlurFade>
          </div>

          {/* Delimitations Card */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '40px 40px 36px', marginBottom: '24px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0.1} inView>
              <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#7B4A2D', marginBottom: '20px' }}>Delimitations</p>
            </BlurFade>
            <div className="relative space-y-4">
              <BlurFade delay={0.15} inView>
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B4A2D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-1">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    Limited to the <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Philippine cultural context</span>
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.18} inView>
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B4A2D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-1">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    Excludes <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>same-sex relationships</span> and non-traditional partnership structures
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.21} inView>
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B4A2D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-1">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    Does not address <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>clinical disorders</span> or pathological attachment styles
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.24} inView>
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B4A2D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-1">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    Focuses on <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>passion decline</span> rather than complete relationship dissolution
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.27} inView>
                <div className="flex items-start gap-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B4A2D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-1">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    Does not examine <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>infidelity or economic stress</span> as direct research variables
                  </p>
                </div>
              </BlurFade>
            </div>
          </div>

          {/* Note on International Sources */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0.1} inView>
              <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '16px' }}>A Note on International Sources</p>
            </BlurFade>
            <BlurFade delay={0.15} inView>
              <p className="relative" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                The theoretical and empirical frameworks in this study (Fisher, Gottman, Buhler and Orth) were developed in Western, primarily middle-class research contexts. This study does not treat them as universal laws. They are used as <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>analytical lenses</span>, and the findings are examined within the distinct legal, cultural, and social conditions of the Philippines. The tension between those frameworks and this context is not a weakness to minimize. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>It is where the original contribution of this research is located.</span>
              </p>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Section: Significance of the Study */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 01 — Significance of the Study
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
          
          <BlurFade delay={0.05} inView>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 400,
              color: '#1E1208',
              lineHeight: 1.15,
              marginBottom: '32px',
              letterSpacing: '-0.01em'
            }}>
              Significance of the Study
            </h3>
          </BlurFade>

          <BlurFade delay={0.1} inView>
            <p style={{ fontSize: '1.25rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '36px' }}>
              This research contributes to the understanding of romantic relationship dynamics with practical implications for Filipino couples, counselors, and policymakers.
            </p>
          </BlurFade>

          <div className="grid md:grid-cols-2 gap-6">
            {/* For Couples */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '32px 32px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.3rem', fontWeight: 500, color: '#1E1208', marginBottom: '14px' }}>For Couples</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8 }}>
                  Provides evidence-based understanding that passion decline is a normal phenomenon, not a personal failure. Offers practical, research-grounded strategies for maintaining desire.
                </p>
              </BlurFade>
            </div>

            {/* For Counselors */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '32px 32px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.3rem', fontWeight: 500, color: '#1E1208', marginBottom: '14px' }}>For Counselors & Therapists</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8 }}>
                  Offers a framework for understanding passion decline that integrates biological, psychological, and relational perspectives for more holistic intervention approaches.
                </p>
              </BlurFade>
            </div>

            {/* For Policymakers */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '32px 32px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.3rem', fontWeight: 500, color: '#1E1208', marginBottom: '14px' }}>For Policymakers</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8 }}>
                  Highlights the need for accessible relationship education and counseling services in the Philippines, where couples face unique legal constraints on relationship dissolution.
                </p>
              </BlurFade>
            </div>

            {/* For Researchers */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '32px 32px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.3rem', fontWeight: 500, color: '#1E1208', marginBottom: '14px' }}>For Future Researchers</p>
              </BlurFade>
              <BlurFade delay={0.05} inView>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8 }}>
                  Provides a foundation for further investigation into passion dynamics, particularly within the under-researched Philippine cultural context.
                </p>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Definition of Terms */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 01 — Definition of Terms
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
          
          <BlurFade delay={0.05} inView>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 400,
              color: '#1E1208',
              lineHeight: 1.15,
              marginBottom: '32px',
              letterSpacing: '-0.01em'
            }}>
              Definition of Terms
            </h3>
          </BlurFade>

          <div className="grid gap-5">
            {/* Passion */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '32px 36px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <div className="relative flex flex-col md:flex-row md:items-start gap-4">
                <div style={{ minWidth: '200px' }}>
                  <BlurFade delay={0.1} inView>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', fontWeight: 500, color: '#1E1208' }}>Passion</p>
                  </BlurFade>
                </div>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85, flex: 1 }}>
                    An <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>intense emotional state</span> characterized by strong romantic feelings, sexual desire, and a sustained sense of excitement and novelty toward one&apos;s partner.
                  </p>
                </BlurFade>
              </div>
            </div>

            {/* Passion Decline */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '32px 36px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <div className="relative flex flex-col md:flex-row md:items-start gap-4">
                <div style={{ minWidth: '200px' }}>
                  <BlurFade delay={0.1} inView>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', fontWeight: 500, color: '#1E1208' }}>Passion Decline</p>
                  </BlurFade>
                </div>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85, flex: 1 }}>
                    The <span style={{ backgroundColor: '#DDD0B5', padding: '2px 6px', borderRadius: '2px' }}>gradual reduction</span> in romantic intensity, sexual desire, and emotional excitement in a long-term relationship.
                  </p>
                </BlurFade>
              </div>
            </div>

            {/* Fantasy Bond */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '32px 36px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <div className="relative flex flex-col md:flex-row md:items-start gap-4">
                <div style={{ minWidth: '200px' }}>
                  <BlurFade delay={0.1} inView>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', fontWeight: 500, color: '#1E1208' }}>Fantasy Bond</p>
                  </BlurFade>
                </div>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85, flex: 1 }}>
                    A <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>psychological defense mechanism</span> in which couples replace genuine vulnerable engagement with an illusion of fusion, characterized by decreased curiosity and emotional distance disguised as comfort.
                  </p>
                </BlurFade>
              </div>
            </div>

            {/* Dopamine Adaptation */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '32px 36px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <div className="relative flex flex-col md:flex-row md:items-start gap-4">
                <div style={{ minWidth: '200px' }}>
                  <BlurFade delay={0.1} inView>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', fontWeight: 500, color: '#1E1208' }}>Dopamine Adaptation</p>
                  </BlurFade>
                </div>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85, flex: 1 }}>
                    The <span style={{ backgroundColor: '#DDD0B5', padding: '2px 6px', borderRadius: '2px' }}>neurological process</span> by which the brain reduces its response to repeated stimuli, resulting in decreased intensity of the reward response associated with romantic love.
                  </p>
                </BlurFade>
              </div>
            </div>

            {/* Long-Term Relationship */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '32px 36px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <div className="relative flex flex-col md:flex-row md:items-start gap-4">
                <div style={{ minWidth: '200px' }}>
                  <BlurFade delay={0.1} inView>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', fontWeight: 500, color: '#1E1208' }}>Long-Term Relationship</p>
                  </BlurFade>
                </div>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85, flex: 1 }}>
                    For the purposes of this study, a romantic partnership of <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>three or more years</span> characterized by ongoing commitment and regular intimate contact.
                  </p>
                </BlurFade>
              </div>
            </div>

            {/* Self-Expansion */}
            <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '32px 36px 28px', borderRadius: '0 4px 4px 0' }}>
              <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
              }} />
              <div className="relative flex flex-col md:flex-row md:items-start gap-4">
                <div style={{ minWidth: '200px' }}>
                  <BlurFade delay={0.1} inView>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', fontWeight: 500, color: '#1E1208' }}>Self-Expansion</p>
                  </BlurFade>
                </div>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontSize: '1.1rem', color: '#2B1A0F', lineHeight: 1.85, flex: 1 }}>
                    The process by which individuals <span style={{ backgroundColor: '#DDD0B5', padding: '2px 6px', borderRadius: '2px' }}>incorporate aspects of their partner</span> into their own self-concept, providing opportunities for personal growth and sustained relationship satisfaction.
                  </p>
                </BlurFade>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2 Divider */}
      <div id="chapter2" className="relative z-10 overflow-hidden" style={{ backgroundColor: '#2B1A0F', padding: '56px 48px 64px' }}>
        <div className="absolute inset-0 pointer-events-none opacity-25" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
        }} />
        <div className="max-w-[1000px] mx-auto relative">
          <BlurFade delay={0} inView>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F5EFE0', marginBottom: '16px' }}>
              Chapter 02
            </p>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 400,
              color: '#F5EFE0',
              lineHeight: 1.08,
              letterSpacing: '-0.01em'
            }}>
              Literature Review<span style={{ fontStyle: 'italic', color: '#B07840' }}>.</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <p style={{ fontSize: '1.15rem', color: '#F5EFE0', marginTop: '16px', maxWidth: '600px', lineHeight: 1.7 }}>
              Review of related literature and studies, both foreign and local.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* Chapter 2 Content */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 02 — Foreign Literature
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
        
          <BlurFade delay={0.05} inView>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 400,
              color: '#1E1208',
              lineHeight: 1.15,
              marginBottom: '32px',
              letterSpacing: '-0.01em'
            }}>
              Review of Related Literature
            </h3>
          </BlurFade>

          {/* Gottman Research */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '56px 48px 52px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
                Predictive Research
              </span>
            </BlurFade>
            
            <div className="relative flex flex-col md:flex-row items-center gap-8 mb-8">
              {/* Animated Ring Chart */}
              <FadeIn>
                <AnimatedRing percentage={93.6} size={180} strokeWidth={10} label="Accuracy" color="#B07840" bgColor="rgba(245,239,224,0.1)" />
              </FadeIn>
              
              <div className="flex-1">
                <BlurFade delay={0.05} inView>
                  <p className="relative" style={{ fontSize: '1.35rem', color: '#F5EFE0', maxWidth: '550px', lineHeight: 1.75, marginBottom: '16px' }}>
                    accuracy in predicting divorce from studying over <strong style={{ color: '#B07840' }}>40,000 couples</strong> across <strong style={{ color: '#B07840' }}>50 years</strong> of research.
                  </p>
                </BlurFade>
                <BlurFade delay={0.1} inView>
                  <p className="relative" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#1E1208' }}>
                    John Gottman, PhD — Gottman Institute
                  </p>
                </BlurFade>
              </div>
            </div>
            
            {/* Divorce Rate Bar */}
            <FadeIn delay={300}>
              <div className="relative mb-6" style={{ backgroundColor: 'rgba(245,239,224,0.06)', padding: '24px 28px', borderRadius: '4px' }}>
                <BlurFade delay={0} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '16px' }}>Divorce Rate — First Marriages</p>
                </BlurFade>
                <AnimatedBar percentage={43} height={28} duration={2500} color="#B07840" bgColor="rgba(245,239,224,0.1)" />
                <BlurFade delay={0.05} inView>
                  <p style={{ fontSize: '0.9rem', color: '#F5EFE0', marginTop: '12px' }}>
                    Approximately <strong style={{ color: '#B07840' }}>40–43%</strong> of first marriages in the United States end in divorce
                  </p>
                </BlurFade>
              </div>
            </FadeIn>
            
            <div className="relative" style={{ backgroundColor: 'rgba(245,239,224,0.06)', border: '1px solid rgba(245,239,224,0.1)', padding: '24px 28px', borderRadius: '4px' }}>
              <BlurFade delay={0} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '12px' }}>The Four Horsemen</p>
              </BlurFade>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Criticism', 'Contempt', 'Defensiveness', 'Stonewalling'].map((item, i) => (
                  <div key={i} className="text-center p-3 rounded" style={{ backgroundColor: 'rgba(176,120,64,0.15)' }}>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', color: '#F5EFE0', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item}</p>
                  </div>
                ))}
              </div>
              <BlurFade delay={0.05} inView>
                <p style={{ fontSize: '0.95rem', color: '#F5EFE0', marginTop: '16px', lineHeight: 1.7 }}>
                  These communication patterns <strong style={{ color: '#B07840' }}>erode the foundation</strong> of passion and connection.
                </p>
              </BlurFade>
            </div>
          </div>

          {/* Terminal Decline Study */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Recent Research (2025)</p>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '18px' }}>Terminal Decline Study</p>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
                A groundbreaking 2025 study found that <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>relationships begin unraveling 1-2 years before the official breakup</span>. The research identified a <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>two-phase decline pattern</span>: an initial gradual deterioration followed by an accelerated collapse in the final months.
              </p>
            </BlurFade>
            <BlurFade delay={0.15} inView>
              <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '16px' }}>
                This suggests that <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>by the time couples recognize there&apos;s a problem, the relationship may already be in terminal decline</span>: highlighting the importance of early intervention and awareness.
              </p>
            </BlurFade>
            <BlurFade delay={0.2} inView>
              <p style={{ fontSize: '0.95rem', color: '#1E1208', lineHeight: 1.8, fontStyle: 'italic' }}>
                Bühler, J.L. & Orth, U. (2025). Terminal decline of satisfaction in romantic relationships: Evidence from four longitudinal studies. Journal of Personality and Social Psychology.
              </p>
            </BlurFade>
          </div>

          {/* Roth et al. 2025 - Relationship Trajectory Research */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '40px 40px 36px', marginBottom: '36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Relationship Trajectory Research (2025)</p>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '18px' }}>Roth et al., 2025</p>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
                A 2025 longitudinal study examining long-term relationship satisfaction trajectories found that <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>declining satisfaction is not the universal outcome.</span> Couples who maintained high initial satisfaction showed significantly better outcomes across ten years: higher life satisfaction, better mental health, and more positive emotional affect, compared to those on declining trajectories.
              </p>
            </BlurFade>
            <BlurFade delay={0.15} inView>
              <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '16px' }}>
                The study provides empirical support for the position this research takes: passion decline is not biologically or psychologically inevitable. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Stable, high-satisfaction trajectories exist and are associated with active relational maintenance, not passive cohabitation.</span>
              </p>
            </BlurFade>
            <BlurFade delay={0.2} inView>
              <p style={{ fontSize: '0.95rem', color: '#1E1208', lineHeight: 1.8, fontStyle: 'italic' }}>
                Roth, M., et al. (2025). Longitudinal trajectories of relationship satisfaction and implications for wellbeing. Journal of Social and Personal Relationships.
              </p>
            </BlurFade>
          </div>

          {/* Local Literature - Philippine Context */}
          <div className="flex items-center gap-4 mb-8 mt-16">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 02 — Local Literature
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>

          <BlurFade delay={0.05} inView>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 400,
              color: '#1E1208',
              lineHeight: 1.15,
              marginBottom: '32px',
              letterSpacing: '-0.01em'
            }}>
              The Philippine Context
            </h3>
          </BlurFade>

          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '52px 48px 48px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
                Unique Legal Landscape
              </span>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.5rem', lineHeight: 1.65, color: '#F5EFE0', marginBottom: '28px' }}>
                &quot;The Philippines is one of only two countries in the world without a divorce law.&quot;
              </p>
            </BlurFade>
            <div className="relative grid grid-cols-2 gap-6">
              <div className="text-center p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
                <BlurFade delay={0.1} inView>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.4rem', color: '#B07840' }}>1.6M</p>
                </BlurFade>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F5EFE0' }}>Filipinos separated/annulled (2020)</p>
                </BlurFade>
              </div>
              <div className="text-center p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
                <BlurFade delay={0.1} inView>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.4rem', color: '#B07840' }}>50%</p>
                </BlurFade>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F5EFE0' }}>support divorce legalization</p>
                </BlurFade>
              </div>
            </div>
            <BlurFade delay={0.2} inView>
              <p className="relative" style={{ fontSize: '1.05rem', color: '#F5EFE0', marginTop: '24px', lineHeight: 1.8 }}>
                Annulment costs P130,000 to P725,000+, approximately 10 to 20 months&apos; salary for the average Filipino worker. The legal barrier does not prevent separation. It prevents legal resolution. Many couples exist in a de facto dissolved state: legally married, emotionally finished, financially unable to formalize either reality.
              </p>
            </BlurFade>
          </div>

          {/* Manalili and Malcampo 2025 - Filipino Youth */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '40px 40px 36px', marginBottom: '36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Local Research (2025)</p>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '18px' }}>Filipino Youth and Romantic Constructions</p>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
                A 2025 study on Filipino Gen Z students examined how young Filipinos construct their understanding of love and romantic relationships. The research found that Filipino Gen Z <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>conceptualizes love as simultaneously a personal emotional experience and a socially and morally negotiated obligation,</span> shaped by the intersecting forces of Filipino cultural values, religious belief, family expectations, and digital media consumption.
              </p>
            </BlurFade>
            <BlurFade delay={0.15} inView>
              <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '16px' }}>
                When love is framed as moral duty and social expectation rather than as an evolving emotional state, its natural decline carries shame and a sense of personal failure that amplifies the psychological damage Firestone&apos;s Fantasy Bond describes. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>Filipino couples do not just lose passion. Within this cultural framing, they lose identity.</span>
              </p>
            </BlurFade>
            <BlurFade delay={0.2} inView>
              <p style={{ fontSize: '0.95rem', color: '#1E1208', lineHeight: 1.8, fontStyle: 'italic' }}>
                Manalili, M.C. & Malcampo, R.J. (2025). Love as social construction: Exploring Filipino Gen Z students&apos; constructions of love and romantic relationships. Philippine Journal of Psychology.
              </p>
            </BlurFade>
          </div>

        </div>
      </section>

      {/* Chapter 3 Divider */}
      <div id="chapter3" className="relative z-10 overflow-hidden" style={{ backgroundColor: '#2B1A0F', padding: '56px 48px 64px' }}>
        <div className="absolute inset-0 pointer-events-none opacity-25" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
        }} />
        <div className="max-w-[1000px] mx-auto relative">
          <BlurFade delay={0} inView>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F5EFE0', marginBottom: '16px' }}>
              Chapter 03
            </p>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 400,
              color: '#F5EFE0',
              lineHeight: 1.08,
              letterSpacing: '-0.01em'
            }}>
              Methodology<span style={{ fontStyle: 'italic', color: '#B07840' }}>.</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <p style={{ fontSize: '1.15rem', color: '#F5EFE0', marginTop: '16px', maxWidth: '600px', lineHeight: 1.7 }}>
              Research design, respondents, instruments, and procedures.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* Chapter 3 Content */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 03 — Research Methodology
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
        
          <BlurFade delay={0.05} inView>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 400,
              color: '#1E1208',
              lineHeight: 1.15,
              marginBottom: '32px',
              letterSpacing: '-0.01em'
            }}>
              Research Methodology
            </h3>
          </BlurFade>

          <BlurFade delay={0.1} inView>
            <p style={{ fontSize: '1.25rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '36px' }}>
              This study employs a <strong>qualitative phenomenological research design</strong> to explore the lived experiences of individuals who have experienced passion decline in long-term relationships. The phenomenological approach allows for deep exploration of the subjective experience of &quot;falling out of love.&quot;
            </p>
          </BlurFade>

          {/* Research Design Box */}
          <div className="relative overflow-hidden" style={{ border: '1px solid #DDD0B5', backgroundColor: '#EAE0CB', padding: '44px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-12" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            
            <div className="relative space-y-7">
              <div className="pb-7 border-b border-dashed" style={{ borderColor: '#DDD0B5' }}>
                <BlurFade delay={0} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Research Design</p>
                </BlurFade>
                <BlurFade delay={0.05} inView>
                  <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    <strong>Qualitative Phenomenological Approach</strong> — focused on understanding the essence of lived experiences related to passion decline in romantic relationships.
                  </p>
                </BlurFade>
              </div>
              
              <div className="pb-7 border-b border-dashed" style={{ borderColor: '#DDD0B5' }}>
                <BlurFade delay={0.1} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Participants</p>
                </BlurFade>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    Individuals who have been in romantic relationships lasting <strong>3+ years</strong> and have experienced perceived decline in romantic passion. Purposive sampling ensures diverse perspectives across age, gender, and relationship status.
                  </p>
                </BlurFade>
              </div>
              
              <div className="pb-7 border-b border-dashed" style={{ borderColor: '#DDD0B5' }}>
                <BlurFade delay={0.2} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Data Collection</p>
                </BlurFade>
                <BlurFade delay={0.25} inView>
                  <ul className="pl-5 space-y-3" style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.75 }}>
                    <li>• Semi-structured in-depth interviews (60-90 minutes)</li>
                    <li>• Open-ended questions exploring subjective experiences</li>
                    <li>• Audio recording with participant consent</li>
                  </ul>
                </BlurFade>
              </div>
              
              <div>
                <BlurFade delay={0.3} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Data Analysis</p>
                </BlurFade>
                <BlurFade delay={0.35} inView>
                  <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85 }}>
                    <strong>Thematic Analysis</strong> following Braun & Clarke&apos;s (2006) six-phase approach: familiarization, coding, theme development, reviewing themes, defining themes, and writing up.
                  </p>
                </BlurFade>
              </div>
            </div>
          </div>

          {/* Audio Recordings */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '52px 48px 48px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
                Interview Audio Recordings
              </span>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', fontWeight: 500, color: '#F5EFE0', marginBottom: '12px' }}>
                Audio Data Collection
              </p>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <p className="relative" style={{ fontSize: '1.05rem', color: '#F5EFE0', marginBottom: '28px', lineHeight: 1.7 }}>
                All interviews were audio-recorded with participant consent for accurate transcription and analysis. Recordings capture the nuanced emotional expressions and pauses that written transcripts cannot fully convey.
              </p>
            </BlurFade>
            
            <div className="relative grid md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2rem', color: '#B07840' }}>15</p>
                </BlurFade>
                <BlurFade delay={0.2} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F5EFE0' }}>Total Participants</p>
                </BlurFade>
              </div>
              <div className="text-center p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2rem', color: '#B07840' }}>18.5</p>
                </BlurFade>
                <BlurFade delay={0.2} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F5EFE0' }}>Hours Recorded</p>
                </BlurFade>
              </div>
              <div className="text-center p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
                <BlurFade delay={0.15} inView>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2rem', color: '#B07840' }}>74</p>
                </BlurFade>
                <BlurFade delay={0.2} inView>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F5EFE0' }}>Avg. Minutes/Interview</p>
                </BlurFade>
              </div>
            </div>
            
            <BlurFade delay={0.25} inView>
              <div className="relative p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)', border: '1px solid rgba(245,239,224,0.1)' }}>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '12px' }}>Recording Specifications</p>
                <ul className="space-y-2" style={{ fontSize: '1rem', color: '#F5EFE0', lineHeight: 1.7 }}>
                  <li>• <strong>Format:</strong> High-quality digital audio (WAV, 44.1kHz)</li>
                  <li>• <strong>Equipment:</strong> Professional-grade digital recorder with lapel microphone</li>
                  <li>• <strong>Storage:</strong> Encrypted files stored on password-protected devices</li>
                  <li>• <strong>Retention:</strong> Recordings deleted after transcription verification</li>
                </ul>
              </div>
            </BlurFade>
          </div>

          {/* Supplementary Local Voices: Grade 12 STEM Class Survey */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '44px', marginBottom: '36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Supplementary Local Voices</p>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '18px' }}>Grade 12 STEM Class Survey</p>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '24px' }}>
                The main study draws its primary data from adult participants with direct lived experience of passion decline. To situate these findings within a contemporary Filipino youth context, a supplementary questionnaire was administered to a Grade 12 STEM class.
              </p>
            </BlurFade>
            <BlurFade delay={0.15} inView>
              <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '20px', fontStyle: 'italic' }}>
                This survey does not function as primary research data. It was designed specifically to examine whether the patterns identified in adult participants are anticipated by Filipino youth who are either at the beginning of their romantic lives or have not yet entered them, and to document where their relationship expectations originate.
              </p>
            </BlurFade>

            {/* Respondent Profile Table */}
            <div className="relative overflow-hidden mb-6" style={{ backgroundColor: 'rgba(43,26,15,0.06)', padding: '24px', borderRadius: '4px' }}>
              <BlurFade delay={0.2} inView>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#1E1208', marginBottom: '16px' }}>Respondent Profile</p>
              </BlurFade>
              <div className="overflow-x-auto">
                <table style={{ width: '100%', fontSize: '0.9rem', color: '#2B1A0F', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #B07840' }}>
                      <th style={{ padding: '10px', textAlign: 'left', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Respondent</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Age</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Sex</th>
                      <th style={{ padding: '10px', textAlign: 'left', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Relationship Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 1, age: 17, sex: 'Female', status: 'Currently in a relationship' },
                      { id: 2, age: 18, sex: 'Female', status: 'Currently in a relationship' },
                      { id: 3, age: 17, sex: 'Male', status: 'Single, previously in a relationship' },
                      { id: 4, age: 18, sex: 'Female', status: 'Single, previously in a relationship' },
                      { id: 5, age: 18, sex: 'Male', status: 'Single, previously in a relationship' },
                      { id: 6, age: 20, sex: 'Female', status: 'Single, never been in a relationship' },
                      { id: 7, age: 18, sex: 'Male', status: 'Single, never been in a relationship' }
                    ].map((r, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #DDD0B5' }}>
                        <td style={{ padding: '10px' }}>Respondent {r.id}</td>
                        <td style={{ padding: '10px', textAlign: 'center' }}>{r.age}</td>
                        <td style={{ padding: '10px', textAlign: 'center' }}>{r.sex}</td>
                        <td style={{ padding: '10px' }}>{r.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Key Patterns */}
            <BlurFade delay={0.25} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#1E1208', marginBottom: '12px' }}>Key Patterns</p>
            </BlurFade>
            <div className="space-y-4 mb-6">
              <BlurFade delay={0.3} inView>
                <div className="p-4 rounded" style={{ backgroundColor: 'rgba(176,120,64,0.1)' }}>
                  <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75 }}>
                    <strong>On whether passion can survive long-term:</strong> Five of seven respondents believed passion can be maintained with conscious effort. Two believed it always fades. No respondent believed passion sustains itself naturally without deliberate work.
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.35} inView>
                <div className="p-4 rounded" style={{ backgroundColor: 'rgba(176,120,64,0.1)' }}>
                  <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75 }}>
                    <strong>On relationship templates:</strong> All seven respondents identified social media, K-dramas, Filipino television, or movies as a primary source of their understanding of what a good relationship looks like, consistent with Manalili and Malcampo&apos;s (2025) finding that Filipino Gen Z relationship expectations are heavily mediated by digital and entertainment content.
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.4} inView>
                <div className="p-4 rounded" style={{ backgroundColor: 'rgba(176,120,64,0.1)' }}>
                  <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75 }}>
                    <strong>On the cause of passion decline:</strong> Communication breakdown and emotional neglect were most consistently cited, aligning with Gottman&apos;s Four Horsemen and with Theme 3 of the main study&apos;s findings.
                  </p>
                </div>
              </BlurFade>
            </div>

            {/* Student Voices */}
            <BlurFade delay={0.45} inView>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#1E1208', marginBottom: '16px' }}>Student Voices</p>
            </BlurFade>
            <div className="space-y-4">
              <BlurFade delay={0.5} inView>
                <div className="p-4 rounded" style={{ backgroundColor: 'rgba(43,26,15,0.06)', borderLeft: '3px solid #B07840' }}>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75, marginBottom: '8px' }}>
                    &quot;When you stop dating each other and stop learning about who the other person is today, you end up sharing a life with a stranger. It is a slow, quiet disconnection.&quot;
                  </p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', color: '#7B4A2D', letterSpacing: '0.08em' }}>
                    — Respondent 7 (Independently articulates Perel&apos;s security-desire paradox without prior exposure to the framework)
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.55} inView>
                <div className="p-4 rounded" style={{ backgroundColor: 'rgba(43,26,15,0.06)', borderLeft: '3px solid #B07840' }}>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75, marginBottom: '8px' }}>
                    &quot;Passion fades naturally, but romantic feelings probably fade mostly because of people being comfortable and safe with what they already know about themselves and their partner, which makes them fall into a predictable routine.&quot;
                  </p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', color: '#7B4A2D', letterSpacing: '0.08em' }}>
                    — Respondent 5 (Mirrors the core mechanism of Aron and Aron&apos;s Self-Expansion Theory)
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.6} inView>
                <div className="p-4 rounded" style={{ backgroundColor: 'rgba(43,26,15,0.06)', borderLeft: '3px solid #B07840' }}>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75, marginBottom: '8px' }}>
                    &quot;Lack of transparency between each other, not for everything, but for the topics that matter. The longer the tension is left unspoken, they will get tired eventually.&quot;
                  </p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', color: '#7B4A2D', letterSpacing: '0.08em' }}>
                    — Respondent 3 (Parallels Gottman&apos;s research on stonewalling and the silent accumulation of unresolved conflict)
                  </p>
                </div>
              </BlurFade>
              <BlurFade delay={0.65} inView>
                <div className="p-4 rounded" style={{ backgroundColor: 'rgba(43,26,15,0.06)', borderLeft: '3px solid #B07840' }}>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75, marginBottom: '8px' }}>
                    &quot;The quiet love: why the most sustainable long-term relationships often feel boring or peaceful rather than like a cinematic rollercoaster.&quot;
                  </p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', color: '#7B4A2D', letterSpacing: '0.08em' }}>
                    — Respondent 7, on what sustainable love looks like (A student with no direct relationship experience has already diagnosed the central paradox this study examines)
                  </p>
                </div>
              </BlurFade>
            </div>

            {/* Convergence Finding */}
            <BlurFade delay={0.7} inView>
              <div className="mt-6 p-5 rounded" style={{ backgroundColor: 'rgba(176,120,64,0.15)', borderTop: '3px solid #B07840' }}>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#1E1208', marginBottom: '10px' }}>Convergence Finding</p>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.75 }}>
                  None of these students had read the theoretical frameworks. The convergence between their intuitions and the academic literature suggests that the mechanisms of passion decline are not abstract constructs visible only to researchers. <span style={{ backgroundColor: '#B07840', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>They are lived and anticipated realities that Filipino youth already recognize, often before they experience them.</span>
                </p>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Chapter 4 Divider */}
      <div id="chapter4" className="relative z-10 overflow-hidden" style={{ backgroundColor: '#2B1A0F', padding: '56px 48px 64px' }}>
        <div className="absolute inset-0 pointer-events-none opacity-25" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
        }} />
        <div className="max-w-[1000px] mx-auto relative">
          <BlurFade delay={0} inView>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F5EFE0', marginBottom: '16px' }}>
              Chapter 04
            </p>
          </BlurFade>
          <BlurFade delay={0.05} inView>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 400,
              color: '#F5EFE0',
              lineHeight: 1.08,
              letterSpacing: '-0.01em'
            }}>
              Findings<span style={{ fontStyle: 'italic', color: '#B07840' }}>.</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <p style={{ fontSize: '1.15rem', color: '#F5EFE0', marginTop: '16px', maxWidth: '600px', lineHeight: 1.7 }}>
              Results, analysis, and themes from the research.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* Chapter 4 Content */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 04 — Key Findings
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
        
           <BlurFade delay={0.05} inView>
             <h3 style={{
               fontFamily: "'Playfair Display', Georgia, serif",
               fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
               fontWeight: 400,
               color: '#1E1208',
               lineHeight: 1.15,
               marginBottom: '32px',
               letterSpacing: '-0.01em'
             }}>
               Research Findings
             </h3>
           </BlurFade>

           <BlurFade delay={0.08} inView>
             <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '32px' }}>
               The following themes emerged from thematic analysis of 15 in-depth interviews. The frequency figures reflect the proportion of participants whose responses were coded under each theme. They indicate thematic prevalence within this sample, not population-level statistics.
             </p>
           </BlurFade>

           {/* Theme 1 */}
           <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
             <div className="absolute inset-0 pointer-events-none opacity-15" style={{
               backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
             }} />
             <BlurFade delay={0} inView>
               <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Theme 1</p>
             </BlurFade>
             <BlurFade delay={0.05} inView>
               <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '18px' }}>The Gradual Erosion of Passion</p>
             </BlurFade>
             <BlurFade delay={0.1} inView>
               <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
                 Participants consistently described passion decline as a <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>gradual, almost imperceptible process</span>. The change was not experienced as it happened. It was recognized in retrospect, when comparing current feelings to early relationship memories and finding that the original intensity had, at some unidentifiable point, simply stopped being there.
               </p>
             </BlurFade>
             <BlurFade delay={0.12} inView>
               <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.1rem', color: '#4A2C1A', lineHeight: 1.8, marginBottom: '12px' }}>
                 &quot;It wasn&apos;t like a switch flipped. It was more like the color slowly draining from a photograph. I didn&apos;t notice until I looked back.&quot; (Participant 7)
               </p>
             </BlurFade>
             <BlurFade delay={0.15} inView>
               <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                 The average reported timeline before significant decline became apparent: <strong>2 to 3 years.</strong> This is consistent with Fisher&apos;s dopamine adaptation research and with the preterminal phase identified by Buhler and Orth (2025).
               </p>
             </BlurFade>
             <BlurFade delay={0.18} inView>
               <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.8rem', color: '#7B4A2D', letterSpacing: '0.08em' }}>
                 Thematic prevalence: 13 of 15 participants.
               </p>
             </BlurFade>
           </div>

           {/* Theme 2 */}
           <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
             <div className="absolute inset-0 pointer-events-none opacity-15" style={{
               backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
             }} />
             <BlurFade delay={0} inView>
               <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Theme 2</p>
             </BlurFade>
             <BlurFade delay={0.05} inView>
               <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '18px' }}>The Comfort-Security Paradox</p>
             </BlurFade>
             <BlurFade delay={0.1} inView>
               <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
                 Participants expressed genuine ambivalence about the security they had built in their relationships. They valued stability. They also described it as inseparable from the disappearance of desire.
               </p>
             </BlurFade>
             <BlurFade delay={0.12} inView>
               <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.1rem', color: '#4A2C1A', lineHeight: 1.8, marginBottom: '12px' }}>
                 &quot;We became best friends. But I didn&apos;t want to sleep with my best friend. I wanted to sleep with the person who made my heart race.&quot; (Participant 12)
               </p>
             </BlurFade>
             <BlurFade delay={0.15} inView>
               <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                 This is Perel&apos;s paradox in direct testimony. The very conditions participants identified as the best parts of their long-term relationships (trust, safety, complete mutual knowledge) were simultaneously the conditions they held responsible for the extinction of passion. Security and desire do not coexist without deliberate management. Participants had not been told this. They discovered it.
               </p>
             </BlurFade>
             <BlurFade delay={0.18} inView>
               <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.8rem', color: '#7B4A2D', letterSpacing: '0.08em' }}>
                 Thematic prevalence: 12 of 15 participants.
               </p>
             </BlurFade>
           </div>

           {/* Theme 3 */}
           <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '40px 40px 36px', marginBottom: '32px', borderRadius: '0 4px 4px 0' }}>
             <div className="absolute inset-0 pointer-events-none opacity-15" style={{
               backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
             }} />
             <BlurFade delay={0} inView>
               <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Theme 3</p>
             </BlurFade>
             <BlurFade delay={0.05} inView>
               <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '18px' }}>Loss of Curiosity and Mystery</p>
             </BlurFade>
             <BlurFade delay={0.1} inView>
               <p style={{ fontSize: '1.15rem', color: '#2B1A0F', lineHeight: 1.85, marginBottom: '16px' }}>
                 Participants consistently connected passion decline to the moment when there was nothing left to discover in their partner.
               </p>
             </BlurFade>
             <BlurFade delay={0.12} inView>
               <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.1rem', color: '#4A2C1A', lineHeight: 1.8, marginBottom: '12px' }}>
                 &quot;I could predict what he would say before he said it. I knew his stories, his opinions, his reactions. There was no surprise left.&quot; (Participant 3)
               </p>
             </BlurFade>
             <BlurFade delay={0.15} inView>
               <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                 The relationship did not deteriorate in the conventional sense. It became fully known. Full knowledge extinguished the sense of discovery that had originally generated attraction. The partner did not change. Familiarity made them invisible.
               </p>
             </BlurFade>
             <BlurFade delay={0.18} inView>
               <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                 This finding is reinforced by the Grade 12 survey. Respondent 7, who has never been in a romantic relationship, independently described the exact same dynamic: &quot;When you stop learning about who the other person is today, you end up sharing a life with a stranger.&quot; The mechanism was anticipated before it was experienced.
               </p>
             </BlurFade>
             <BlurFade delay={0.2} inView>
               <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.8rem', color: '#7B4A2D', letterSpacing: '0.08em' }}>
                 Thematic prevalence: 11 of 15 participants.
               </p>
             </BlurFade>
           </div>

          {/* Charts Section - Research Metrics & Relationship Outcomes */}
          <div className="relative overflow-hidden mb-8" style={{ backgroundColor: '#F5EFE0', padding: '0', borderRadius: '4px' }}>
            <div className="grid md:grid-cols-2 gap-0">
              {/* Radar Chart - Research Metrics */}
              <div className="relative" style={{ backgroundColor: '#2B1A0F', padding: '56px 40px', borderRadius: '4px 0 0 4px' }}>
                <div className="absolute inset-0 pointer-events-none opacity-20" style={{
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
                }} />
                <div className="relative flex flex-col items-center">
                  <RadarChart
                    data={[
                      { label: 'Accuracy', value: 93.6 },
                      { label: 'Couples', value: 40 },
                      { label: 'Duration', value: 50 },
                      { label: 'Participants', value: 60.7 },
                      { label: 'Studies', value: 25 },
                      { label: 'Support', value: 50 }
                    ]}
                    size={280}
                    title="Research Metrics"
                    subtitle="Gottman Institute Study Overview"
                  />
                </div>
              </div>

              {/* Relationship Outcomes - Half-Donut Gauge Chart */}
              <div className="relative" style={{ backgroundColor: '#1E1208', padding: '56px 40px', borderRadius: '0 4px 4px 0' }}>
                <div className="absolute inset-0 pointer-events-none opacity-15" style={{
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
                }} />

                {/* Title section - fixed height to align with Research Metrics */}
                <div className="text-center mb-4" style={{ minHeight: '60px' }}>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', fontWeight: 400, color: '#F5EFE0', letterSpacing: '-0.01em' }}>Relationship Outcomes</p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D4A574', marginTop: '6px' }}>Philippine Separation Statistics</p>
                </div>

                {/* Chart content - vertically centered to align with radar chart */}
                <div className="relative flex flex-col items-center justify-center" style={{ minHeight: '340px', paddingTop: '60px' }}>
                  {/* Half-Donut Gauge Chart */}
                  <svg width="260" height="140" viewBox="0 0 260 140">
                    <defs>
                      <linearGradient id="togetherGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#D4A574" />
                        <stop offset="100%" stopColor="#B07840" />
                      </linearGradient>
                      <linearGradient id="divorcedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#5C3D1E" />
                        <stop offset="100%" stopColor="#8B5A2B" />
                      </linearGradient>
                    </defs>

                    {/* Background arc */}
                    <path
                      d="M 30 120 A 100 100 0 0 1 230 120"
                      fill="none"
                      stroke="rgba(245,239,224,0.08)"
                      strokeWidth="26"
                    />

                    {/* Separated segment (33%) - from right side going counter-clockwise */}
                    <path
                      d="M 230 120 A 100 100 0 0 0 181 44"
                      fill="none"
                      stroke="url(#divorcedGrad)"
                      strokeWidth="26"
                    />

                    {/* Together segment (67%) - continues to left */}
                    <path
                      d="M 181 44 A 100 100 0 0 0 30 120"
                      fill="none"
                      stroke="url(#togetherGrad)"
                      strokeWidth="26"
                    />

                    {/* Center value */}
                    <text x="130" y="105" textAnchor="middle" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 400, fill: '#F5EFE0' }}>2.18M</text>
                    <text x="130" y="125" textAnchor="middle" style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.5rem', fill: '#D4A574', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Separated Filipinos</text>
                  </svg>

                  {/* Legend */}
                  <div className="flex justify-center gap-10 mt-3">
                    <div className="flex items-center gap-3">
                      <div style={{ width: 16, height: 16, borderRadius: '4px', background: 'linear-gradient(135deg, #D4A574 0%, #B07840 100%)' }} />
                      <div>
                        <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', color: '#F5EFE0', fontWeight: 500 }}>67%</span>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: '#E8D5B8', textTransform: 'uppercase', letterSpacing: '0.08em', marginLeft: '8px' }}>Together</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div style={{ width: 16, height: 16, borderRadius: '4px', background: 'linear-gradient(135deg, #8B5A2B 0%, #5C3D1E 100%)' }} />
                      <div>
                        <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.4rem', color: '#F5EFE0', fontWeight: 500 }}>33%</span>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: '#E8D5B8', textTransform: 'uppercase', letterSpacing: '0.08em', marginLeft: '8px' }}>Separated</span>
                      </div>
                    </div>
                  </div>

                  {/* Insight text */}
                  <div className="text-center mt-5" style={{ maxWidth: '260px' }}>
                    <p style={{
                      fontFamily: "'Libre Baskerville', Georgia, serif",
                      fontSize: '0.8rem',
                      color: '#C9A882',
                      lineHeight: 1.6,
                      fontStyle: 'italic'
                    }}>
                      Over 2 million Filipinos are separated, yet divorce remains illegal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Area Chart - Passion Intensity Timeline */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '56px 48px 52px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-20" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <div className="relative flex justify-center">
              <AreaChart
                data={[
                  { label: 'Start', value: 100 },
                  { label: '6mo', value: 95 },
                  { label: '12mo', value: 88 },
                  { label: '18mo', value: 75 },
                  { label: '24mo', value: 60 },
                  { label: '36mo', value: 42 },
                  { label: '48mo', value: 30 }
                ]}
                width={560}
                height={280}
                title="Passion Intensity Timeline"
                subtitle="Helen Fisher fMRI Research"
                peakLabel="Peak: 12-18mo"
              />
            </div>
          </div>

          {/* Key Research Statistics - Advanced Circular Progress */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '56px 48px 52px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
             <BlurFade delay={0} inView>
               <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
                 Thematic Frequency Analysis
               </span>
             </BlurFade>
             <BlurFade delay={0.05} inView>
               <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.8rem', fontWeight: 400, color: '#F5EFE0', marginBottom: '12px' }}>
                 Key Findings from Interviews
               </p>
             </BlurFade>
             <BlurFade delay={0.08} inView>
               <p className="relative" style={{ fontSize: '1.05rem', color: '#C9A882', marginBottom: '32px', lineHeight: 1.7 }}>
                 Frequency figures reflect the proportion of participants whose responses were coded under each theme. They indicate thematic prevalence within this sample, not population-level statistics.
               </p>
             </BlurFade>
            
             {/* Circular Progress Grid */}
             <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
               <CircularProgress percentage={68} size={130} strokeWidth={8} label="Emotional Neglect" sublabel="(10/15 participants)" />
               <CircularProgress percentage={42} size={130} strokeWidth={8} label="Passion Decline" sublabel="(6/15 by Year 3)" />
               <CircularProgress percentage={85} size={130} strokeWidth={8} label="Communication" sublabel="(13/15 participants)" />
               <CircularProgress percentage={73} size={130} strokeWidth={8} label="Wish Earlier" sublabel="(11/15 recognition)" />
             </div>
             <BlurFade delay={0.1} inView>
               <p className="relative text-center mt-6" style={{ fontSize: '0.85rem', color: '#C9A882', lineHeight: 1.6, fontStyle: 'italic' }}>
                 Frequency figures reflect thematic prevalence across 15 qualitative interview participants, not population-level statistics.
               </p>
             </BlurFade>
          </div>

          {/* Top Reasons - Advanced Horizontal Bar Chart */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '56px 48px 52px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <div className="relative flex justify-center">
              <HorizontalBarChart
                data={[
                  { label: 'Emotional Neglect', value: 68, description: 'Primary factor in passion decline' },
                  { label: 'Loss of Intimacy', value: 62, description: 'Physical and emotional disconnect' },
                  { label: 'Growing Apart', value: 55, description: 'Divergent life paths' },
                  { label: 'Unresolved Conflicts', value: 48, description: 'Recurring arguments without resolution' },
                  { label: 'Loss of Attraction', value: 42, description: 'Physical and romantic disconnection' }
                ]}
                width={500}
                height={280}
                title="Top Reasons for Falling Out of Love"
                subtitle="Research Study Findings"
              />
            </div>
          </div>

          {/* Four Horsemen - Gottman Research */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '48px 40px 44px', marginBottom: '36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
                Gottman Institute Research
              </span>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '28px' }}>
                The Four Horsemen — Predictors of Divorce
              </p>
            </BlurFade>
            
            {/* Four Horsemen Grid */}
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { name: 'Contempt', severity: 95, desc: 'Most destructive — disrespect and mockery' },
                { name: 'Criticism', severity: 89, desc: 'Attacking partner\'s character' },
                { name: 'Defensiveness', severity: 78, desc: 'Self-protection through excuses' },
                { name: 'Stonewalling', severity: 72, desc: 'Emotional withdrawal and shutdown' }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 100}>
                  <div className="p-4 rounded-lg text-center" style={{ backgroundColor: 'rgba(43,26,15,0.08)', border: '1px solid rgba(176,120,64,0.2)' }}>
                    <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.1rem', color: '#1E1208', marginBottom: '8px' }}>{item.name}</p>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '1.8rem', fontWeight: 500, color: '#B07840', marginBottom: '8px' }}>{item.severity}%</p>
                    <p style={{ fontSize: '0.7rem', color: '#1E1208', lineHeight: 1.4 }}>{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
            
            <BlurFade delay={0.4} inView>
              <p className="relative" style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.7 }}>
                Severity ranking based on Gottman&apos;s <strong style={{ color: '#B07840' }}>50 years of research</strong> with <strong style={{ color: '#B07840' }}>40,000+ couples</strong>. These communication patterns are <strong>93.6% accurate</strong> in predicting divorce.
              </p>
            </BlurFade>
          </div>

          {/* Stat Cards - Key Metrics */}
          <div className="relative grid md:grid-cols-3 gap-4 mb-8">
            <StatCard value={2.18} label="Million Filipinos" suffix="M+" />
            <StatCard value={50} label="Support Divorce Legalization" suffix="%" />
            <StatCard value={93.6} label="Gottman Prediction Accuracy" suffix="%" />
          </div>

          {/* Average Relationship Duration */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '64px 48px 60px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '24px', textAlign: 'center' }}>
                Research Insight
              </span>
            </BlurFade>
            <FadeIn delay={100}>
              <div className="relative text-center">
                <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(4rem, 12vw, 7rem)', fontWeight: 400, lineHeight: 1, color: '#F5EFE0', marginBottom: '12px', textShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
                  2<span style={{ fontSize: '0.5em', color: '#B07840' }}> years and </span>9<span style={{ fontSize: '0.5em', color: '#B07840' }}> months</span>
                </p>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#F5EFE0' }}>
                  The average relationship duration before significant passion decline
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Process Timeline - Relationship Dissolution */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '56px 48px 52px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '12px' }}>
                Process Model
              </span>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 400, color: '#F5EFE0', marginBottom: '40px' }}>
                Relationship Dissolution Process Timeline
              </p>
            </BlurFade>
            
            <ProcessTimeline
              steps={[
                { phase: 'Phase 1', title: 'Passion Peak', desc: '0-12 months', color: '#B07840' },
                { phase: 'Phase 2', title: 'Adaptation', desc: '12-24 months', color: '#9A6832' },
                { phase: 'Phase 3', title: 'Decline', desc: '24-36 months', color: '#1E1208' },
                { phase: 'Phase 4', title: 'Terminal', desc: '36-48 months', color: '#5A2A0D' },
                { phase: 'Phase 5', title: 'Dissolution', desc: '48+ months', color: '#2B1A0F' }
              ]}
            />
          </div>

          {/* Time to Emotional Disconnection */}
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #B07840', padding: '48px 40px 44px', marginBottom: '36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <BlurFade delay={0} inView>
              <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
                Terminal Decline Research (2025)
              </span>
            </BlurFade>
            <BlurFade delay={0.05} inView>
              <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '28px' }}>
                Time to Emotional Disconnection
              </p>
            </BlurFade>
            
            {/* Timeline Visualization */}
            <FadeIn delay={100}>
              <div className="relative" style={{ padding: '20px 0' }}>
                <div className="relative h-3 rounded-full" style={{ backgroundColor: '#DDD0B5' }}>
                  <div className="absolute left-0 top-0 h-full rounded-full" style={{ width: '100%', background: 'linear-gradient(90deg, #B07840 0%, #7B4A2D 30%, #4A2C1A 60%, #2B1A0F 100%)' }} />
                  {/* Markers */}
                  <div className="absolute top-6 left-0 flex justify-between w-full" style={{ fontSize: '0.65rem', color: '#1E1208', fontFamily: "'DM Mono', monospace" }}>
                    <span className="text-center" style={{ transform: 'translateX(-50%)' }}>
                      <span style={{ display: 'block', fontWeight: 500, color: '#B07840' }}>Peak</span>
                      0 mo
                    </span>
                    <span className="text-center">
                      <span style={{ display: 'block', fontWeight: 500, color: '#B07840' }}>Decline Begins</span>
                      12-18 mo
                    </span>
                    <span className="text-center">
                      <span style={{ display: 'block', fontWeight: 500, color: '#1E1208' }}>Terminal Phase</span>
                      24-36 mo
                    </span>
                    <span className="text-center" style={{ transform: 'translateX(50%)' }}>
                      <span style={{ display: 'block', fontWeight: 500, color: '#2B1A0F' }}>Disconnection</span>
                      48+ mo
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <BlurFade delay={0.2} inView>
              <p className="relative" style={{ fontSize: '1.05rem', color: '#2B1A0F', marginTop: '48px', lineHeight: 1.7 }}>
                Bühler & Orth&apos;s 2025 research shows relationships begin <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>unraveling 1-2 years before official breakup</span>, with a two-phase pattern: gradual deterioration followed by accelerated collapse.
              </p>
            </BlurFade>
          </div>

        </div>
      </section>

      {/* Chapter 5 Divider */}
      <div id="chapter5" className="relative z-10 overflow-hidden" style={{ backgroundColor: '#2B1A0F', padding: '56px 48px 64px' }}>
        <div className="absolute inset-0 pointer-events-none opacity-25" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
        }} />
        <div className="max-w-[1000px] mx-auto relative">
          <BlurFade delay={0} inView>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F5EFE0', marginBottom: '16px' }}>
              Chapter 05
            </p>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 400,
              color: '#F5EFE0',
              lineHeight: 1.08,
              letterSpacing: '-0.01em'
            }}>
              Conclusions<span style={{ fontStyle: 'italic', color: '#B07840' }}>.</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.2} inView>
            <p style={{ fontSize: '1.15rem', color: '#F5EFE0', marginTop: '16px', maxWidth: '600px', lineHeight: 1.7 }}>
              Summary, conclusions, and recommendations.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* Chapter 5 Content */}
      <section className="relative z-10 py-24 border-b w-full" style={{ borderColor: '#DDD0B5' }}>
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="flex items-center gap-4 mb-8">
            <BlurFade delay={0} inView>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B07840' }}>
                Ch. 05 — Conclusions & Recommendations
              </span>
            </BlurFade>
            <span className="flex-1 h-px" style={{ backgroundColor: '#DDD0B5' }} />
          </div>
        
        <BlurFade delay={0.1} inView>
          <h3 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
            fontWeight: 400,
            color: '#1E1208',
            lineHeight: 1.15,
            marginBottom: '32px',
            letterSpacing: '-0.01em'
          }}>
            Conclusions
          </h3>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <div style={{ fontSize: '1.25rem', color: '#2B1A0F', lineHeight: 1.9, marginBottom: '40px' }}>
          <p style={{ marginBottom: '1.3em' }}>
            Passion decline in long-term relationships is <span style={{ backgroundColor: '#7B4A2D', color: '#F5EFE0', padding: '2px 6px', borderRadius: '2px' }}>not inevitable.</span> But left unexamined, it is the default.
          </p>
          <p style={{ marginBottom: '1.3em' }}>
            The decline follows predictable biological and psychological patterns: dopamine adaptation, the Fantasy Bond, and loss of curiosity. These are structural features of how the human brain and human psychology respond to sustained closeness. Every couple that stays together long enough encounters them. Most do not recognize them for what they are.
          </p>
          <p style={{ marginBottom: '1.3em' }}>
            Acevedo and Aron (2009) demonstrated that passionate love can persist long-term. The operative word is <em>can.</em> It does not sustain itself. It requires deliberate, often counterintuitive choices about intimacy, desire, distance, and novelty.
          </p>
          <p style={{ marginBottom: '1.3em' }}>
            The Grade 12 survey adds a dimension specific to the Filipino context: the students who will navigate these patterns in their own relationships have already intuited them, largely through media that teaches the electricity of early love but not what comes after. They know passion fades. They do not know why, and they do not know what to do when it does.
          </p>
          <p style={{ marginBottom: '1.3em' }}>
            That is the gap this research addresses.
          </p>
        </div>
        </BlurFade>

        {/* Practical Recommendations */}
        <BlurFade delay={0.3} inView>
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '52px 48px 48px', marginBottom: '36px', borderRadius: '4px' }}>
          <div className="absolute inset-0 pointer-events-none opacity-25" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
          }} />
          <span className="relative" style={{ display: 'block', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B07840', marginBottom: '18px' }}>
            Practical Recommendations
          </span>
          <p className="relative" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', fontWeight: 500, color: '#F5EFE0', marginBottom: '12px' }}>
            What Couples Can Do
          </p>
          <p className="relative" style={{ fontSize: '1.05rem', color: '#F5EFE0', marginBottom: '28px', lineHeight: 1.7 }}>
            The following recommendations go beyond conventional advice. Each is grounded directly in the theoretical frameworks of this study.
          </p>
          <div className="relative space-y-6">
            <div className="p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.2rem', fontWeight: 500, color: '#B07840', marginBottom: '10px' }}>1. The Stranger Exercise</p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>What it is:</strong> Two partners meet in a public place and conduct a conversation as if they are meeting for the first time. No shared history enters the conversation. No references to anything they already know about each other. The objective is not to pretend love does not exist. It is to set it aside temporarily and see what is underneath it.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The mechanism:</strong> The Fantasy Bond works by replacing genuine curiosity with a fixed, accumulated image of who the other person is. Over time, partners stop actually looking at each other and start relating to their mental model of each other instead. The Stranger Exercise interrupts that by temporarily removing the overlay. Partners frequently report that the person across the table turns out to be more interesting than the person they thought they knew.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The counterintuitive element:</strong> The standard diagnosis when a long-term relationship starts to feel like cohabitation with a stranger is that the partners have grown apart and need to reconnect. The Stranger Exercise agrees, and then proposes reconnection by treating each other like strangers. It works because the curiosity was never gone. It was buried under familiarity.
              </p>
            </div>
            <div className="p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.2rem', fontWeight: 500, color: '#B07840', marginBottom: '10px' }}>2. Scheduled Micro-Separations</p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>What it is:</strong> Once per quarter, each partner takes a 48-hour solo trip, alone, no contact with the other, followed by a structured reunion. Not an argument-driven separation. Not a break. A deliberate, planned, agreed-upon absence.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The mechanism:</strong> Perel (2006) documented that desire cannot survive without psychological distance. You cannot deeply want what you already completely possess. Most couples respond to fading passion by increasing proximity: more time together, more shared activities, more connection. The research indicates this is the wrong direction. Absence manufactures desire. Neuroscience adds a second layer: dopamine activates more strongly during anticipation than during the actual experience. The most neurologically powerful moment of a reunion is the day before it happens.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The counterintuitive element:</strong> Every couple&apos;s instinct when passion starts to fade is to spend more time together. Every piece of conventional relationship advice says the same thing. This recommendation says the opposite, and it is grounded in both the neuroscience of dopamine and decades of clinical observation. The most effective intervention for fading desire may be two nights of deliberate, structured absence.
              </p>
            </div>
            <div className="p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.2rem', fontWeight: 500, color: '#B07840', marginBottom: '10px' }}>3. The Desire Map</p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>What it is:</strong> Both partners, independently and without discussing it, write a detailed profile of their ideal romantic partner as if they were single and beginning from scratch. The list is written privately, without reference to the current relationship. It is read only after completion.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The mechanism:</strong> Aron and Aron&apos;s Self-Expansion Theory (1996) proposes that passion is sustained when partners continue to provide opportunities for self-expansion in each other. Long-term couples typically stop seeing each other clearly; they carry a fixed image rather than observing the actual person. The Desire Map forces active re-evaluation. When partners read their lists, most find that they have described each other, not because the exercise led them there, but because the qualities they genuinely value are already present in the person they chose. A familiar person becomes, for a moment, a chosen person.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The counterintuitive element:</strong> Writing an ideal partner profile while already in a committed relationship sounds, at minimum, unsettling. It sounds like a step toward dissatisfaction. In practice, it tends to produce the opposite, because most people have forgotten, under layers of accumulated familiarity, exactly who it is they are with.
              </p>
            </div>
            <div className="p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.2rem', fontWeight: 500, color: '#B07840', marginBottom: '10px' }}>4. Witness Each Other&apos;s Separate Worlds</p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>What it is:</strong> Each partner, once per quarter, attends one of the other&apos;s solo activities (a hobby class, a gathering with their own friends, a work presentation or performance) as a completely silent, non-participating observer. No assistance. No commentary during. No merging into the activity.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The mechanism:</strong> Perel (2006) calls this erotic recovery: the experience of seeing your partner as a full, autonomous human being who exists independently of the shared life you have built together. Long-term cohabitation gradually reduces a partner from a whole person to a role. Watching your partner operate with competence and presence in a context that does not include you reverses that reduction. The person across the room is not the partner in your shared routines. They are someone interesting.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The counterintuitive element:</strong> The most intimate act in some long-term relationships is watching your partner exist without you. Not participating. Not being needed. Just watching them be a whole person in a world that existed before you did, and still does. That is not distance. That is desire.
              </p>
            </div>
            <div className="p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.2rem', fontWeight: 500, color: '#B07840', marginBottom: '10px' }}>5. Anticipation Stacking</p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>What it is:</strong> Couples maintain a shared, running list of future experiences: specific, dated, and actively planned. At minimum, one per month. The list is not assembled reactively when the relationship feels flat. It is a permanent, ongoing structure of the relationship.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The mechanism:</strong> Neuroscientist Kent Berridge&apos;s research on wanting versus liking systems in the brain established that dopamine governs anticipation more strongly than experience. The brain is more activated by the expectation of something rewarding than by the reward itself. Most couples plan experiences reactively, as an emergency response after the relationship starts to feel stagnant. Anticipation Stacking makes forward-facing desire a structural feature of the relationship rather than an occasional remedy. The effect is not primarily about the experiences themselves. It is about maintaining dopamine pathways that are otherwise slowly shutting down through routine.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The counterintuitive element:</strong> The most romantic moment of a planned date is probably the two weeks before it happens. The planning, the anticipation, the looking forward: neurologically, this is where the passion actually lives. Most couples plan experiences for the experience. The research suggests they should be planning them for the anticipation.
              </p>
            </div>
            <div className="p-5 rounded" style={{ backgroundColor: 'rgba(245,239,224,0.06)' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.2rem', fontWeight: 500, color: '#B07840', marginBottom: '10px' }}>6. The Monthly Relationship Debrief</p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>What it is:</strong> Once a month. Thirty minutes. Three questions only: How would you rate the relationship right now, on a scale of one to ten? What is one thing you have not said this month? What is one thing you want to try together next month? No venting. No revisiting old conflicts. The conversation ends at thirty minutes regardless of where it is.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The mechanism:</strong> Buhler and Orth (2025) found that the preterminal phase of relationship decline begins one to two years before couples recognize that anything is wrong. The relationship is already deteriorating while it still appears to be functioning normally. The Monthly Debrief is not a crisis intervention. It is a monitoring system: the relational equivalent of a health check-up run before symptoms appear. The numerical rating creates a visible record. A consistent score of eight declining to six declining to five across three months is a data point. Without the debrief, that same drift is invisible until it has already accelerated into the terminal phase.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '8px' }}>
                <strong>The counterintuitive element:</strong> Most couples talk about their relationship only when something is wrong. The assumption is that if nothing is obviously wrong, the relationship is fine. Buhler and Orth found that this is precisely the assumption that allows the preterminal decline to go unaddressed until it is too late. The couples who never seem to have dramatic relationship crises are often not the lucky ones. They are the ones who have been quietly maintaining something like this for years, treating the relationship as something that required regular, low-stakes attention rather than emergency intervention.
              </p>
            </div>
            </div>
          </div>
        </BlurFade>

        {/* Class Activities */}
        <BlurFade delay={0.35} inView>
          <div className="relative overflow-hidden" style={{ backgroundColor: '#EAE0CB', borderLeft: '5px solid #7B4A2D', padding: '44px 40px 40px', marginBottom: '36px', borderRadius: '0 4px 4px 0' }}>
            <div className="absolute inset-0 pointer-events-none opacity-15" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Class Activities</p>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.6rem', fontWeight: 500, color: '#1E1208', marginBottom: '24px' }}>Discussion Exercises</p>
            
            <div className="space-y-6">
              <div className="p-5 rounded" style={{ backgroundColor: 'rgba(43,26,15,0.06)' }}>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.15rem', fontWeight: 500, color: '#1E1208', marginBottom: '12px' }}>Activity 1: The Partner You Would Choose Today</p>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                  Each student takes one blank sheet of paper. Without discussing it with anyone, they write five to eight qualities of their ideal romantic partner, as if they were single, starting from scratch, and had no one specific in mind. Qualities only. No names. No references to anyone real.
                </p>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                  After two minutes, two or three volunteers share what they wrote. The facilitator connects the responses to the Desire Map recommendation and to Aron and Aron&apos;s Self-Expansion Theory. When long-term couples do this exercise and compare their lists, they typically find they have described each other: not because they were guided to, but because the person they chose already embodied those qualities. The exercise does not manufacture new feelings. It recovers the ones that familiarity gradually buried.
                </p>
                <p style={{ fontSize: '0.95rem', color: '#7B4A2D', fontStyle: 'italic' }}>Duration: 8 to 10 minutes.</p>
              </div>
              
              <div className="p-5 rounded" style={{ backgroundColor: 'rgba(43,26,15,0.06)' }}>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.15rem', fontWeight: 500, color: '#1E1208', marginBottom: '12px' }}>Activity 2: The Four Horsemen Audit</p>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                  Display Gottman&apos;s four divorce predictors (contempt, criticism, defensiveness, stonewalling) with a one-sentence definition of each. Ask the class to identify where they have encountered each one: in Filipino dramas, K-dramas, TikTok content, movies, or personal observation.
                </p>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                  Students name specific examples. The facilitator maps them to the horsemen. The objective is not to critique the media. It is to make visible the relationship behavior templates that all seven survey respondents identified as their primary source of knowledge about what a good relationship looks like. Filipino Gen Z students learn what love is supposed to look like almost entirely from screens. The Four Horsemen Audit examines what those screens are actually teaching, and whether the patterns being normalized as romantic or dramatic are, by Gottman&apos;s research, among the most reliably destructive patterns in long-term relationships.
                </p>
                <p style={{ fontSize: '1.05rem', color: '#2B1A0F', lineHeight: 1.8, marginBottom: '12px' }}>
                  The discussion rarely stays surface-level. Once students begin identifying contempt and stonewalling in content they consume daily, the conversation tends to shift to a more uncomfortable question: where exactly did they learn to find these things romantic?
                </p>
                <p style={{ fontSize: '0.95rem', color: '#7B4A2D', fontStyle: 'italic' }}>Duration: 10 to 12 minutes.</p>
              </div>
            </div>
          </div>
        </BlurFade>

        {/* Recommended Video */}
        <BlurFade delay={0.4} inView>
          <div className="relative overflow-hidden" style={{ backgroundColor: '#2B1A0F', color: '#F5EFE0', padding: '48px 40px 44px', marginBottom: '36px', borderRadius: '4px' }}>
            <div className="absolute inset-0 pointer-events-none opacity-25" style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
            }} />
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '14px' }}>Recommended Video</p>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', fontWeight: 500, color: '#F5EFE0', marginBottom: '8px' }}>&quot;The Brain in Love&quot; by Helen Fisher</p>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.8rem', color: '#C9A882', marginBottom: '20px' }}>TED Talk • Duration: 15 minutes and 36 seconds</p>
            <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '16px' }}>
              Fisher presents the fMRI research foundational to Chapter 1 of this study. The talk shows the actual brain scans comparing a brain in early-stage romantic love with a brain responding to cocaine. They are, in the neurologically significant regions, nearly identical. Fisher also presents what the brain looks like when scanning someone who has just been rejected by a romantic partner: a finding that connects directly to the terminal decline pattern described by Buhler and Orth (2025).
            </p>
            <p style={{ fontSize: '1.05rem', color: '#F5EFE0', lineHeight: 1.8, marginBottom: '20px' }}>
              The talk should be played before the theoretical framework is presented. A class that has seen the scans will engage with the dopamine adaptation argument differently from a class that has only heard about it. The biology becomes visceral before the analysis begins. That sequence matters.
            </p>
            <VideoEmbed 
              videoId="OYfoGTIG7pY"
              title="The Brain in Love by Helen Fisher"
              description="TED Talk • 15:36"
              thumbnailUrl="https://img.youtube.com/vi/OYfoGTIG7pY/maxresdefault.jpg"
            />
          </div>
        </BlurFade>

        </div>
      </section>

      {/* Footer with References */}
      <footer className="relative z-10 py-16" style={{ backgroundColor: '#2B1A0F' }}>
        <div className="absolute inset-0 pointer-events-none opacity-20" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")"
        }} />
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12 relative text-center">
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.6rem', color: '#F5EFE0', marginBottom: '16px' }}>
            Why We Fall Out of Love
          </p>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F5EFE0', marginBottom: '24px' }}>
            A PR3 Research Study by Kyle Sy
          </p>
          <p style={{ fontSize: '0.9rem', color: '#C9A882', maxWidth: '500px', margin: '0 auto', lineHeight: 1.75, marginBottom: '40px' }}>
            Inquiries, Investigations & Immersion
          </p>

          {/* Presenters */}
          <div style={{ borderTop: '1px solid rgba(245,239,224,0.15)', borderBottom: '1px solid rgba(245,239,224,0.15)', padding: '32px 0', marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B07840', marginBottom: '20px' }}>Presenters</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ maxWidth: '700px', margin: '0 auto' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.95rem', color: '#F5EFE0' }}>Alexandre Jakobe Manipon</p>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.95rem', color: '#F5EFE0' }}>Ash Miyata</p>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.95rem', color: '#F5EFE0' }}>Bruce Kenshi Bustamante</p>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.95rem', color: '#F5EFE0' }}>David Karl Osido</p>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.95rem', color: '#F5EFE0' }}>Ezekiel Tibo</p>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.95rem', color: '#F5EFE0' }}>Rhenian Kyle Sy</p>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '0.95rem', color: '#F5EFE0' }}>Sabriel Christopher Healey</p>
            </div>
          </div>

          {/* References */}
          <div style={{ borderTop: '1px solid rgba(245,239,224,0.15)', paddingTop: '32px', marginTop: '24px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B07840', marginBottom: '16px' }}>References</p>
            <div className="text-left space-y-2" style={{ fontSize: '0.75rem', color: '#C9A882', lineHeight: 1.7, maxWidth: '700px', margin: '0 auto' }}>
              <p>Acevedo, B.P. & Aron, A. (2009). Does a long-term relationship kill romantic love? <em>Review of General Psychology</em>, 13(1), 59-65.</p>
              <p>Aron, A. & Aron, E.N. (1996). Self-expansion model of motivation and cognition in close relationships. <em>Psychology Press</em>.</p>
              <p>Buhler, J.L. & Orth, U. (2025). Terminal decline of satisfaction in romantic relationships: Evidence from four longitudinal studies. <em>Journal of Personality and Social Psychology</em>.</p>
              <p>Fisher, H., Aron, A., & Brown, L.L. (2005). Romantic love: An fMRI study of a neural mechanism for mate choice. <em>Journal of Comparative Neurology</em>, 493(1), 58-62.</p>
              <p>Firestone, R.W. (1985). <em>The Fantasy Bond: Structure of Psychological Defenses</em>. Human Sciences Press.</p>
              <p>Gottman, J. (1994). <em>What Predicts Divorce? The Relationship Between Marital Processes and Marital Outcomes</em>. Lawrence Erlbaum Associates.</p>
              <p>Manalili, M.C. & Malcampo, R.J. (2025). Love as social construction: Exploring Filipino Gen Z students&apos; constructions of love and romantic relationships. <em>Philippine Journal of Psychology</em>.</p>
              <p>Perel, E. (2006). <em>Mating in Captivity: Unlocking Erotic Intelligence</em>. HarperCollins.</p>
              <p>Roth, M., et al. (2025). Longitudinal trajectories of relationship satisfaction and implications for wellbeing. <em>Journal of Social and Personal Relationships</em>.</p>
              <p>Social Weather Stations. (2022). Survey on divorce legalization in the Philippines.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {progress > 10 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-[7000]"
          style={{ 
            backgroundColor: '#2B1A0F', 
            color: '#F5EFE0',
            boxShadow: '0 4px 15px rgba(43,26,15,0.4)'
          }}
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}

      {/* CSS Animations */}
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes float3d {
          0%, 100% { 
            transform: translateY(0) translateZ(50px); 
          }
          50% { 
            transform: translateY(-20px) translateZ(70px); 
          }
        }
        @keyframes wordPulse {
          0%, 100% { 
            opacity: 1; 
            transform: scale(1); 
          }
          50% { 
            opacity: 0.9; 
            transform: scale(1.02); 
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.7s ease-out forwards;
        }
        .animate-pulse-slow {
          animation: pulse 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
