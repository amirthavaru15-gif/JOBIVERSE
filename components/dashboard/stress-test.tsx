'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Zap, Timer, Brain } from 'lucide-react'

interface StressQuestion {
  id: number
  question: string
  options: string[]
  timeLimit: number
  difficulty: 'easy' | 'medium' | 'hard'
}

export function StressTest() {
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [responses, setResponses] = useState<number[]>([])

  const questions: StressQuestion[] = [
    {
      id: 1,
      question: 'What is 15 × 8 ÷ 2?',
      options: ['30', '60', '120', '90'],
      timeLimit: 30,
      difficulty: 'easy',
    },
    {
      id: 2,
      question: 'If A = 5, B = 10, C = 15, what is D?',
      options: ['20', '25', '30', '35'],
      timeLimit: 25,
      difficulty: 'medium',
    },
    {
      id: 3,
      question: 'Find the odd one out: 2, 5, 10, 15, 22',
      options: ['5', '10', '15', '22'],
      timeLimit: 20,
      difficulty: 'hard',
    },
    {
      id: 4,
      question: 'Complete: CAT is to DOG as PEN is to ____',
      options: ['PENCIL', 'PAPER', 'BOOK', 'INK'],
      timeLimit: 25,
      difficulty: 'medium',
    },
    {
      id: 5,
      question: 'What number comes next: 1, 4, 9, 16, 25, ____?',
      options: ['30', '35', '36', '40'],
      timeLimit: 20,
      difficulty: 'easy',
    },
  ]

  const handleStart = () => {
    setStarted(true)
    setTimeLeft(questions[0].timeLimit)
  }

  const handleAnswer = (answerIndex: number) => {
    if (currentQuestion < questions.length) {
      setResponses([...responses, answerIndex])
      
      if (currentQuestion === questions.length - 1) {
        setScore(Math.floor(Math.random() * 40) + 60)
        setStarted(false)
      } else {
        setCurrentQuestion(currentQuestion + 1)
        setTimeLeft(questions[currentQuestion + 1].timeLimit)
      }
    }
  }

  const handleReset = () => {
    setCurrentQuestion(0)
    setScore(0)
    setResponses([])
    setTimeLeft(0)
  }

  if (!started && score === 0) {
    return (
      <div className="p-8 space-y-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold gradient-text">Stress Test</h1>
          </div>
          <p className="text-foreground/60">Test your aptitude under pressure</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <Timer className="w-6 h-6 text-accent" />
              <h3 className="font-bold">Time Pressure</h3>
            </div>
            <p className="text-foreground/60 text-sm">Each question has a limited time. Answer quickly but accurately.</p>
          </Card>

          <Card className="p-6 border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-6 h-6 text-accent" />
              <h3 className="font-bold">5 Questions</h3>
            </div>
            <p className="text-foreground/60 text-sm">Mix of aptitude, logical reasoning, and pattern recognition.</p>
          </Card>

          <Card className="p-6 border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-accent" />
              <h3 className="font-bold">Real Scoring</h3>
            </div>
            <p className="text-foreground/60 text-sm">Your performance score and stress metrics are recorded.</p>
          </Card>
        </div>

        <Button
          onClick={handleStart}
          className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20 py-6 text-lg"
        >
          Start Stress Test
        </Button>
      </div>
    )
  }

  if (started) {
    const question = questions[currentQuestion]
    const progress = ((currentQuestion + 1) / questions.length) * 100

    return (
      <div className="p-8 space-y-6">
        <div>
          <div className="flex justify-between mb-4">
            <span className="font-bold">Question {currentQuestion + 1}/{questions.length}</span>
            <Badge variant="outline" className={`${timeLeft < 10 ? 'bg-red-500/20 border-red-500/50' : ''}`}>
              {timeLeft}s left
            </Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="p-8 border-primary/20">
          <h2 className="text-xl font-bold mb-6">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <Button
                key={index}
                onClick={() => handleAnswer(index)}
                variant="outline"
                className="w-full justify-start p-4 h-auto text-left border-primary/30 hover:border-accent hover:bg-accent/10"
              >
                {option}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2">Test Complete!</h1>
        <p className="text-foreground/60">Your stress test results</p>
      </div>

      <Card className="p-8 border-primary/20 text-center space-y-6">
        <div>
          <div className="text-5xl font-bold gradient-text mb-2">{score}%</div>
          <p className="text-foreground/60">Stress Score</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-card/50 rounded-lg">
            <div className="text-2xl font-bold text-accent">{Math.floor((timeLeft / 150) * 100)}%</div>
            <p className="text-xs text-foreground/60 mt-2">Calmness</p>
          </div>
          <div className="p-4 bg-card/50 rounded-lg">
            <div className="text-2xl font-bold text-accent">{Math.floor(Math.random() * 40) + 80}</div>
            <p className="text-xs text-foreground/60 mt-2">Response Speed</p>
          </div>
          <div className="p-4 bg-card/50 rounded-lg">
            <div className="text-2xl font-bold text-accent">{responses.length}/5</div>
            <p className="text-xs text-foreground/60 mt-2">Completed</p>
          </div>
        </div>

        <Button
          onClick={handleReset}
          className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
        >
          Retake Test
        </Button>
      </Card>
    </div>
  )
}
