'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Target, ExternalLink, Clock } from 'lucide-react'
import { useState } from 'react'

const APTITUDE_QUESTIONS = [
  { id: 1, question: 'If A can complete a work in 10 days and B in 15 days, how many days will they take together?', options: ['6', '8', '12', '25/3'], correct: 3 },
  { id: 2, question: '20% of 150 = ?', options: ['20', '30', '40', '50'], correct: 1 },
  { id: 3, question: 'Find the missing number: 2, 6, 12, 20, ?', options: ['28', '30', '32', '35'], correct: 2 },
  { id: 4, question: 'A train travels 150 km in 3 hours. What is its speed?', options: ['40 km/h', '50 km/h', '60 km/h', '75 km/h'], correct: 1 },
  { id: 5, question: 'What is 15% of 200?', options: ['20', '25', '30', '35'], correct: 2 }
]

const TECHNICAL_QUESTIONS = [
  { id: 1, question: 'What is the time complexity of Binary Search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correct: 1 },
  { id: 2, question: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array', 'Tree'], correct: 1 },
  { id: 3, question: 'What does REST API stand for?', options: ['Remote Exchange Service Token', 'Representational State Transfer', 'Resource Exchange Standard Transport', 'None'], correct: 1 },
  { id: 4, question: 'Which sorting algorithm has best average case?', options: ['Bubble Sort', 'Merge Sort', 'Quick Sort', 'Selection Sort'], correct: 2 },
  { id: 5, question: 'What is the main feature of OOP?', options: ['Functions', 'Encapsulation', 'Variables', 'Arrays'], correct: 1 }
]

const HR_QUESTIONS = [
  'Tell me about yourself and your background.',
  'Why should we hire you for this position?',
  'What are your greatest strengths?',
  'Where do you see yourself in 5 years?',
  'How do you handle stress and pressure at work?'
]

function QuizModal({ questions, onClose, type }: { questions: any[], onClose: () => void, type: string }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [answered, setAnswered] = useState<number | null>(null)

  const handleAnswer = (index: number) => {
    setAnswered(index)
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setAnswered(null)
    } else {
      setShowResults(true)
    }
  }

  if (showResults) {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <Card className="p-8 bg-card max-w-md w-full mx-4">
          <h2 className="text-2xl font-bold text-center mb-4">Quiz Results</h2>
          <div className="text-center mb-6">
            <p className="text-5xl font-bold text-accent mb-2">{score}/{questions.length}</p>
            <p className="text-foreground/60">Correct Answers</p>
          </div>
          <div className="text-center mb-6">
            <Badge className="bg-accent/20 text-accent">
              {((score / questions.length) * 100).toFixed(1)}% Score
            </Badge>
          </div>
          <Button onClick={onClose} className="w-full bg-gradient-to-r from-primary to-accent">
            Close
          </Button>
        </Card>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <Card className="p-8 bg-card max-w-2xl w-full mx-4">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Question {currentQuestion + 1}/{questions.length}</h2>
            <Badge variant="outline">{type} Quiz</Badge>
          </div>
          <div className="w-full bg-card/50 rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <p className="text-lg font-semibold mb-6">{question.question}</p>

        <div className="space-y-2 mb-6">
          {question.options.map((option: string, idx: number) => (
            <Button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={answered !== null}
              className={`w-full justify-start text-left ${
                answered === idx
                  ? idx === question.correct
                    ? 'bg-green-500/20 border-green-500 text-green-300'
                    : 'bg-red-500/20 border-red-500 text-red-300'
                  : 'bg-card/50 hover:bg-card/80 border border-border'
              }`}
            >
              {option}
            </Button>
          ))}
        </div>

        {answered !== null && (
          <Button 
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-primary to-accent"
          >
            {currentQuestion === questions.length - 1 ? 'See Results' : 'Next Question'}
          </Button>
        )}
      </Card>
    </div>
  )
}

export function PlacementTestsEnhanced() {
  const [showAptitudeQuiz, setShowAptitudeQuiz] = useState(false)
  const [showTechnicalQuiz, setShowTechnicalQuiz] = useState(false)
  const [showHRQuiz, setShowHRQuiz] = useState(false)

  const tests = [
    {
      id: 1,
      title: 'Aptitude Test',
      description: 'Quantitative & Logical Reasoning',
      icon: '📊',
      links: [
        { name: 'IndianBIX', url: 'https://www.indiabix.com/', icon: '📚' }
      ],
      color: 'from-blue-600 to-blue-400',
      quiz: true,
      onQuiz: () => setShowAptitudeQuiz(true)
    },
    {
      id: 2,
      title: 'Technical Test',
      description: 'Coding & Problem Solving',
      icon: '💻',
      links: [
        { name: 'LeetCode', url: 'https://leetcode.com/', icon: '🔧' },
        { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/', icon: '📖' }
      ],
      color: 'from-green-600 to-green-400',
      quiz: true,
      onQuiz: () => setShowTechnicalQuiz(true)
    },
    {
      id: 3,
      title: 'HR Interview',
      description: 'Communication & Behavioral',
      icon: '🤝',
      links: [
        { name: 'InterviewBit', url: 'https://interviewbit.com/', icon: '🎯' },
        { name: 'AmbitionBox', url: 'https://www.ambitionbox.com/interviews', icon: '💼' }
      ],
      color: 'from-purple-600 to-purple-400',
      quiz: true,
      onQuiz: () => setShowHRQuiz(true)
    }
  ]

  return (
    <div className="p-8 space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Target className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Placement Simulation Tests</h1>
        </div>
        <p className="text-foreground/60">Practice with real platforms or quick internal quizzes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tests.map(test => (
          <Card key={test.id} className="p-6 bg-card/50 backdrop-blur-xl border border-border/50 hover:border-accent/30 transition-all">
            <div className="space-y-4">
              <div className="text-4xl">{test.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">{test.title}</h3>
                <p className="text-sm text-foreground/60">{test.description}</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground/60">Practice Platforms:</p>
                {test.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-accent/10 hover:bg-accent/20 rounded-lg text-sm text-accent transition-colors"
                  >
                    <span>{link.icon}</span>
                    <span className="flex-1">{link.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>

              <div className="space-y-2 pt-4 border-t border-border/30">
                <Button
                  onClick={test.onQuiz}
                  className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Quick Quiz
                </Button>
                <Button
                  onClick={() => window.open(test.links[0].url, '_blank')}
                  variant="outline"
                  className="w-full border-accent/30 hover:border-accent hover:bg-accent/5"
                >
                  Open Platform
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showAptitudeQuiz && <QuizModal questions={APTITUDE_QUESTIONS} type="Aptitude" onClose={() => setShowAptitudeQuiz(false)} />}
      {showTechnicalQuiz && <QuizModal questions={TECHNICAL_QUESTIONS} type="Technical" onClose={() => setShowTechnicalQuiz(false)} />}
    </div>
  )
}
