'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Trophy, HelpCircle } from 'lucide-react'
import { FadeIn } from '@/components/AnimatedStats'

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

interface QuizProps {
  title: string
  questions: QuizQuestion[]
  className?: string
}

export function Quiz({ title, questions, className = '' }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<boolean[]>(new Array(questions.length).fill(false))
  const [correctAnswers, setCorrectAnswers] = useState<boolean[]>(new Array(questions.length).fill(false))

  const handleAnswer = (answerIndex: number) => {
    if (answered[currentQuestion]) return
    
    setSelectedAnswer(answerIndex)
    setShowResult(true)
    
    const isCorrect = answerIndex === questions[currentQuestion].correctAnswer
    if (isCorrect) {
      setScore(score + 1)
    }
    
    const newAnswered = [...answered]
    newAnswered[currentQuestion] = true
    setAnswered(newAnswered)
    
    const newCorrect = [...correctAnswers]
    newCorrect[currentQuestion] = isCorrect
    setCorrectAnswers(newCorrect)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(null)
      setShowResult(answered[currentQuestion - 1])
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnswered(new Array(questions.length).fill(false))
    setCorrectAnswers(new Array(questions.length).fill(false))
  }

  const allAnswered = answered.every(a => a)
  const question = questions[currentQuestion]

  return (
    <FadeIn className={`relative overflow-hidden rounded-lg ${className}`} style={{ backgroundColor: '#EAE0CB' }}>
      {/* Header */}
      <div className="relative p-6 border-b" style={{ borderColor: '#DDD0B5' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-5 h-5" style={{ color: '#B07840' }} />
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.25rem', color: '#1E1208' }}>
              {title}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {answered.map((a, i) => (
              <div 
                key={i}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{ 
                  backgroundColor: a 
                    ? correctAnswers[i] 
                      ? '#B07840' 
                      : '#7B4A2D'
                    : '#DDD0B5'
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 h-1 rounded-full overflow-hidden" style={{ backgroundColor: '#DDD0B5' }}>
          <div 
            className="h-full rounded-full transition-all duration-500"
            style={{ 
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              backgroundColor: '#B07840'
            }}
          />
        </div>
      </div>
      
      {/* Question */}
      <div className="p-6">
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B07840', marginBottom: '12px' }}>
          Question {currentQuestion + 1} of {questions.length}
        </p>
        <p style={{ fontSize: '1.15rem', color: '#1E1208', lineHeight: 1.7, marginBottom: '24px' }}>
          {question.question}
        </p>
        
        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index
            const isCorrect = index === question.correctAnswer
            const showCorrect = showResult && isCorrect
            const showIncorrect = showResult && isSelected && !isCorrect
            
            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={answered[currentQuestion]}
                className="w-full text-left p-4 rounded transition-all duration-300 border-2"
                style={{ 
                  borderColor: showCorrect 
                    ? '#B07840' 
                    : showIncorrect 
                      ? '#7B4A2D'
                      : isSelected 
                        ? '#B07840'
                        : '#DDD0B5',
                  backgroundColor: showCorrect 
                    ? 'rgba(176,120,64,0.1)' 
                    : showIncorrect 
                      ? 'rgba(123,74,45,0.1)'
                      : isSelected 
                        ? 'rgba(176,120,64,0.05)'
                        : 'transparent',
                  opacity: answered[currentQuestion] && !isSelected && !isCorrect ? 0.5 : 1,
                  cursor: answered[currentQuestion] ? 'default' : 'pointer'
                }}
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ 
                      backgroundColor: showCorrect 
                        ? '#B07840' 
                        : showIncorrect 
                          ? '#7B4A2D'
                          : '#DDD0B5'
                    }}
                  >
                    {showCorrect && <CheckCircle2 className="w-4 h-4" style={{ color: '#F5EFE0' }} />}
                    {showIncorrect && <XCircle className="w-4 h-4" style={{ color: '#F5EFE0' }} />}
                    {!showResult && (
                      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', color: '#7B4A2D' }}>
                        {String.fromCharCode(65 + index)}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '1rem', color: '#1E1208', lineHeight: 1.5 }}>
                    {option}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
        
        {/* Explanation */}
        {showResult && question.explanation && (
          <div 
            className="mt-6 p-4 rounded"
            style={{ backgroundColor: 'rgba(176,120,64,0.1)', borderLeft: '3px solid #B07840' }}
          >
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B07840', marginBottom: '8px' }}>
              Explanation
            </p>
            <p style={{ fontSize: '0.95rem', color: '#4A2C1A', lineHeight: 1.7 }}>
              {question.explanation}
            </p>
          </div>
        )}
        
        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className="px-4 py-2 rounded transition-all duration-300"
            style={{ 
              fontFamily: "'DM Mono', monospace",
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: currentQuestion === 0 ? '#DDD0B5' : '#B07840',
              backgroundColor: currentQuestion === 0 ? 'transparent' : 'rgba(176,120,64,0.1)',
              cursor: currentQuestion === 0 ? 'default' : 'pointer'
            }}
          >
            Previous
          </button>
          
          {currentQuestion < questions.length - 1 ? (
            <button
              onClick={nextQuestion}
              className="px-4 py-2 rounded transition-all duration-300"
              style={{ 
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#F5EFE0',
                backgroundColor: '#B07840'
              }}
            >
              Next
            </button>
          ) : allAnswered ? (
            <button
              onClick={resetQuiz}
              className="flex items-center gap-2 px-4 py-2 rounded transition-all duration-300"
              style={{ 
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#F5EFE0',
                backgroundColor: '#2B1A0F'
              }}
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              disabled={!answered[currentQuestion]}
              className="px-4 py-2 rounded transition-all duration-300"
              style={{ 
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: answered[currentQuestion] ? '#F5EFE0' : '#7B4A2D',
                backgroundColor: answered[currentQuestion] ? '#B07840' : '#DDD0B5',
                cursor: answered[currentQuestion] ? 'pointer' : 'default'
              }}
            >
              Next
            </button>
          )}
        </div>
      </div>
      
      {/* Score Display */}
      {allAnswered && (
        <div className="p-6 border-t" style={{ borderColor: '#DDD0B5', backgroundColor: 'rgba(176,120,64,0.05)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6" style={{ color: '#B07840' }} />
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.25rem', color: '#1E1208' }}>
                Quiz Complete!
              </p>
            </div>
            <div className="text-right">
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2rem', color: '#B07840' }}>
                {score}/{questions.length}
              </p>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#7B4A2D' }}>
                {Math.round((score / questions.length) * 100)}% Correct
              </p>
            </div>
          </div>
        </div>
      )}
    </FadeIn>
  )
}

// Sample quiz for the research presentation
export function PassionDeclineQuiz() {
  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: 'According to Helen Fisher\'s research, how long does passionate love typically last due to dopamine adaptation?',
      options: ['6-12 months', '12-18 months to 3 years', '5-7 years', 'It never fades'],
      correctAnswer: 1,
      explanation: 'Fisher\'s fMRI research showed that passionate love typically lasts 12-18 months to 3 years due to natural dopamine adaptation in the brain.'
    },
    {
      id: 2,
      question: 'What did Robert Firestone identify as the "fantasy bond"?',
      options: ['A deep romantic connection', 'A defense mechanism replacing real engagement with an illusion of fusion', 'The ideal relationship dynamic', 'A type of couples therapy'],
      correctAnswer: 1,
      explanation: 'Firestone\'s "fantasy bond" is a psychological defense mechanism where couples replace real, vulnerable engagement with an illusion of fusion — essentially trading passion for perceived safety.'
    },
    {
      id: 3,
      question: 'According to Esther Perel, what paradox exists between love and desire?',
      options: ['Love requires distance, desire requires closeness', 'Love enjoys knowing everything; desire needs mystery', 'Love fades over time, desire grows stronger', 'Love and desire are the same thing'],
      correctAnswer: 1,
      explanation: 'Perel documented that "Love enjoys knowing everything about you; desire needs mystery." The conditions that create lasting love (predictability, familiarity) are actually enemies of erotic desire.'
    },
    {
      id: 4,
      question: 'What accuracy did Gottman achieve in predicting divorce from studying 40,000+ couples?',
      options: ['67%', '93.6%', '85%', '50%'],
      correctAnswer: 1,
      explanation: 'Gottman achieved 93.6% accuracy in predicting divorce by identifying the "Four Horsemen": criticism, contempt, defensiveness, and stonewalling.'
    },
    {
      id: 5,
      question: 'According to the 2025 Bühler & Orth study, when do relationships begin unraveling before the official breakup?',
      options: ['1-2 months before', '6 months before', '1-2 years before', 'On the day of breakup'],
      correctAnswer: 2,
      explanation: 'The 2025 terminal decline study found that relationships begin unraveling 1-2 years before the official breakup, following a two-phase decline pattern.'
    }
  ]

  return (
    <Quiz 
      title="Test Your Knowledge"
      questions={questions}
    />
  )
}
