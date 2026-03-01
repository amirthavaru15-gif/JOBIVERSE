'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BookOpen, ExternalLink, Filter, Search } from 'lucide-react'
import { useState } from 'react'

const COURSES = [
  {
    id: 1,
    category: 'DSA',
    title: 'Data Structures & Algorithms',
    difficulty: 'Medium',
    resources: [
      { name: 'TakeUForward', url: 'https://takeuforward.org/', icon: '📚' },
      { name: 'LeetCode', url: 'https://leetcode.com/', icon: '💻' }
    ],
    roiScore: 'High',
    demand: '94%',
    salaryGrowth: '+45%',
    learningTime: '12 weeks'
  },
  {
    id: 2,
    category: 'Technical',
    title: 'Full Stack Web Development',
    difficulty: 'Medium',
    resources: [
      { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/', icon: '🔧' },
      { name: 'InterviewBit', url: 'https://interviewbit.com/', icon: '🎯' }
    ],
    roiScore: 'High',
    demand: '88%',
    salaryGrowth: '+38%',
    learningTime: '10 weeks'
  },
  {
    id: 3,
    category: 'Cloud',
    title: 'AWS Cloud Computing',
    difficulty: 'Hard',
    resources: [
      { name: 'AWS Training', url: 'https://aws.amazon.com/training/', icon: '☁️' }
    ],
    roiScore: 'High',
    demand: '82%',
    salaryGrowth: '+52%',
    learningTime: '14 weeks'
  },
  {
    id: 4,
    category: 'Frontend',
    title: 'React & Modern JavaScript',
    difficulty: 'Medium',
    resources: [
      { name: 'React Docs', url: 'https://react.dev/', icon: '⚛️' },
      { name: 'LeetCode', url: 'https://leetcode.com/', icon: '💻' }
    ],
    roiScore: 'High',
    demand: '90%',
    salaryGrowth: '+40%',
    learningTime: '8 weeks'
  }
]

export function LearningRoadmapEnhanced() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [filterDifficulty, setFilterDifficulty] = useState('All')

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'All' || course.category === filterCategory
    const matchesDifficulty = filterDifficulty === 'All' || course.difficulty === filterDifficulty
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  return (
    <div className="p-8 space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Learning Roadmap</h1>
        </div>
        <p className="text-foreground/60">Curated learning paths with industry-aligned resources</p>
      </div>

      {/* Search and Filters */}
      <Card className="p-6 bg-card/30 backdrop-blur-xl border border-border/50">
        <div className="space-y-4">
          <div className="flex items-center gap-2 bg-card/50 rounded-lg px-4 py-2 border border-border">
            <Search className="w-4 h-4 text-accent" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold">Category:</span>
              {['All', 'DSA', 'Technical', 'Cloud', 'Frontend'].map(cat => (
                <Badge
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`cursor-pointer ${
                    filterCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-card/50 text-foreground/60 hover:text-foreground'
                  }`}
                >
                  {cat}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">Difficulty:</span>
              {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
                <Badge
                  key={diff}
                  onClick={() => setFilterDifficulty(diff)}
                  className={`cursor-pointer ${
                    filterDifficulty === diff
                      ? 'bg-primary text-white'
                      : 'bg-card/50 text-foreground/60 hover:text-foreground'
                  }`}
                >
                  {diff}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map(course => (
          <Card key={course.id} className="p-6 bg-card/50 backdrop-blur-xl border border-border/50 hover:border-accent/30 transition-all">
            <div className="space-y-4">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{course.title}</h3>
                    <p className="text-xs text-foreground/50 mt-1">{course.category}</p>
                  </div>
                  <Badge variant="outline" className="border-accent/30">{course.difficulty}</Badge>
                </div>
              </div>

              {/* ROI Section */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                <div>
                  <p className="text-xs text-foreground/60">ROI Score</p>
                  <p className="text-sm font-bold text-accent">{course.roiScore}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground/60">Demand</p>
                  <p className="text-sm font-bold text-accent">{course.demand}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground/60">Salary Growth</p>
                  <p className="text-sm font-bold text-green-400">{course.salaryGrowth}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground/60">Learning Time</p>
                  <p className="text-sm font-bold text-foreground">{course.learningTime}</p>
                </div>
              </div>

              {/* Resources */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground/60">Resources:</p>
                <div className="flex flex-wrap gap-2">
                  {course.resources.map((resource, idx) => (
                    <a
                      key={idx}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-1 bg-accent/10 hover:bg-accent/20 rounded-lg text-sm text-accent transition-colors"
                    >
                      <span>{resource.icon}</span>
                      <span>{resource.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => {
                  if (course.resources.length > 0) {
                    window.open(course.resources[0].url, '_blank')
                  }
                }}
                className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
              >
                Start Learning
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <Card className="p-8 text-center bg-card/30">
          <p className="text-foreground/60">No courses found matching your filters</p>
        </Card>
      )}
    </div>
  )
}
