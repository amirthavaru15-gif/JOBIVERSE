'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BookOpen, ExternalLink, Bookmark, Search } from 'lucide-react'

interface Course {
  id: string
  title: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  platform: string
  url: string
  description: string
  skillsGained: string[]
  estimatedTime: string
  priority: 'High' | 'Medium' | 'Low'
}

const COURSES_DATA: Course[] = [
  // DSA & Programming
  {
    id: 'dsa-1',
    title: 'Master Data Structures & Algorithms',
    category: 'DSA',
    difficulty: 'Intermediate',
    platform: 'TakeUForward',
    url: 'https://takeuforward.org/',
    description: 'Complete DSA course covering arrays, linked lists, trees, graphs, and DP',
    skillsGained: ['DSA', 'Problem Solving', 'Competitive Programming'],
    estimatedTime: '12 weeks',
    priority: 'High',
  },
  {
    id: 'dsa-2',
    title: 'GeeksforGeeks Data Structures',
    category: 'DSA',
    difficulty: 'Beginner',
    platform: 'GeeksforGeeks',
    url: 'https://www.geeksforgeeks.org/data-structures/',
    description: 'Free comprehensive DSA tutorials with examples',
    skillsGained: ['Fundamentals', 'Theory'],
    estimatedTime: '8 weeks',
    priority: 'High',
  },
  {
    id: 'dsa-3',
    title: 'LeetCode Premium',
    category: 'DSA',
    difficulty: 'Advanced',
    platform: 'LeetCode',
    url: 'https://leetcode.com/',
    description: '2000+ coding problems for interview preparation',
    skillsGained: ['Interview Skills', 'Problem Solving'],
    estimatedTime: '16 weeks',
    priority: 'High',
  },
  {
    id: 'dsa-4',
    title: 'NeetCode 150',
    category: 'DSA',
    difficulty: 'Intermediate',
    platform: 'NeetCode',
    url: 'https://neetcode.io/',
    description: 'Curated 150 problems for tech interviews',
    skillsGained: ['Interview Prep', 'Algorithm Optimization'],
    estimatedTime: '10 weeks',
    priority: 'High',
  },

  // Cloud & DevOps
  {
    id: 'cloud-1',
    title: 'AWS Cloud Practitioner Certification',
    category: 'Cloud',
    difficulty: 'Beginner',
    platform: 'AWS Training',
    url: 'https://www.aws.training/',
    description: 'Official AWS cloud fundamentals and services',
    skillsGained: ['AWS', 'Cloud Concepts'],
    estimatedTime: '4 weeks',
    priority: 'Medium',
  },
  {
    id: 'cloud-2',
    title: 'Docker Getting Started',
    category: 'DevOps',
    difficulty: 'Beginner',
    platform: 'Docker Docs',
    url: 'https://docs.docker.com/get-started/',
    description: 'Learn containerization with Docker',
    skillsGained: ['Docker', 'Containers'],
    estimatedTime: '2 weeks',
    priority: 'Medium',
  },
  {
    id: 'cloud-3',
    title: 'Kubernetes Documentation',
    category: 'DevOps',
    difficulty: 'Advanced',
    platform: 'Kubernetes',
    url: 'https://kubernetes.io/docs/home/',
    description: 'Complete Kubernetes orchestration guide',
    skillsGained: ['Kubernetes', 'Orchestration'],
    estimatedTime: '8 weeks',
    priority: 'Low',
  },

  // AI & ML
  {
    id: 'ml-1',
    title: 'Andrew Ng Machine Learning Course',
    category: 'ML',
    difficulty: 'Intermediate',
    platform: 'Coursera',
    url: 'https://www.coursera.org/learn/machine-learning',
    description: 'Foundational ML concepts by Andrew Ng',
    skillsGained: ['Machine Learning', 'Supervised Learning'],
    estimatedTime: '11 weeks',
    priority: 'High',
  },
  {
    id: 'ml-2',
    title: 'FastAI Course',
    category: 'ML',
    difficulty: 'Intermediate',
    platform: 'FastAI',
    url: 'https://course.fast.ai/',
    description: 'Practical deep learning for coders',
    skillsGained: ['Deep Learning', 'Neural Networks'],
    estimatedTime: '7 weeks',
    priority: 'Medium',
  },
  {
    id: 'ml-3',
    title: 'Kaggle Learn',
    category: 'ML',
    difficulty: 'Beginner',
    platform: 'Kaggle',
    url: 'https://www.kaggle.com/learn',
    description: 'Short courses on ML and data science',
    skillsGained: ['Data Science', 'Python'],
    estimatedTime: '4 weeks',
    priority: 'Medium',
  },

  // Web Development
  {
    id: 'web-1',
    title: 'React Official Documentation',
    category: 'Frontend',
    difficulty: 'Beginner',
    platform: 'React',
    url: 'https://react.dev/learn',
    description: 'Official React interactive tutorial',
    skillsGained: ['React', 'JavaScript'],
    estimatedTime: '3 weeks',
    priority: 'High',
  },
  {
    id: 'web-2',
    title: 'Next.js Learning Path',
    category: 'Frontend',
    difficulty: 'Intermediate',
    platform: 'Vercel',
    url: 'https://nextjs.org/learn',
    description: 'Build full-stack applications with Next.js',
    skillsGained: ['Next.js', 'Full Stack'],
    estimatedTime: '4 weeks',
    priority: 'High',
  },
  {
    id: 'web-3',
    title: 'Node.js Learning',
    category: 'Backend',
    difficulty: 'Beginner',
    platform: 'Node.js',
    url: 'https://nodejs.dev/learn',
    description: 'Official Node.js learning resources',
    skillsGained: ['Node.js', 'Backend'],
    estimatedTime: '3 weeks',
    priority: 'High',
  },
  {
    id: 'web-4',
    title: 'FreeCodeCamp',
    category: 'Frontend',
    difficulty: 'Beginner',
    platform: 'FreeCodeCamp',
    url: 'https://www.freecodecamp.org/',
    description: 'Free comprehensive coding bootcamp',
    skillsGained: ['Web Development', 'Multiple Technologies'],
    estimatedTime: '20 weeks',
    priority: 'High',
  },

  // Aptitude & Placement
  {
    id: 'aptitude-1',
    title: 'IndiaBix Placement Preparation',
    category: 'Aptitude',
    difficulty: 'Beginner',
    platform: 'IndiaBix',
    url: 'https://www.indiabix.com/',
    description: 'Comprehensive aptitude and reasoning practice',
    skillsGained: ['Quantitative Aptitude', 'Logical Reasoning'],
    estimatedTime: '6 weeks',
    priority: 'Medium',
  },
  {
    id: 'aptitude-2',
    title: 'PrepInsta Placement Program',
    category: 'Aptitude',
    difficulty: 'Intermediate',
    platform: 'PrepInsta',
    url: 'https://prepinsta.com/',
    description: 'Complete placement preparation program',
    skillsGained: ['Aptitude', 'Interview Skills'],
    estimatedTime: '8 weeks',
    priority: 'Medium',
  },
  {
    id: 'aptitude-3',
    title: 'InterviewBit Interview Prep',
    category: 'Interview',
    difficulty: 'Intermediate',
    platform: 'InterviewBit',
    url: 'https://www.interviewbit.com/',
    description: 'Coding and system design interview preparation',
    skillsGained: ['System Design', 'Problem Solving'],
    estimatedTime: '12 weeks',
    priority: 'High',
  },

  // Soft Skills
  {
    id: 'soft-1',
    title: 'LinkedIn Learning',
    category: 'SoftSkills',
    difficulty: 'Beginner',
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/learning/',
    description: 'Communication and professional development',
    skillsGained: ['Communication', 'Leadership'],
    estimatedTime: '4 weeks',
    priority: 'Medium',
  },
]

const CATEGORIES = ['All', 'DSA', 'Cloud', 'ML', 'Frontend', 'Backend', 'Aptitude', 'Interview', 'SoftSkills']
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced']

export function CoursesHub() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set())

  const filteredCourses = COURSES_DATA.filter(course => {
    const categoryMatch = selectedCategory === 'All' || course.category === selectedCategory
    const difficultyMatch = selectedDifficulty === 'All' || course.difficulty === selectedDifficulty
    const searchMatch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    return categoryMatch && difficultyMatch && searchMatch
  })

  const toggleBookmark = (id: string) => {
    const newBookmarked = new Set(bookmarked)
    if (newBookmarked.has(id)) {
      newBookmarked.delete(id)
    } else {
      newBookmarked.add(id)
    }
    setBookmarked(newBookmarked)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-400/20 text-green-400'
      case 'Intermediate':
        return 'bg-yellow-400/20 text-yellow-400'
      case 'Advanced':
        return 'bg-red-400/20 text-red-400'
      default:
        return 'bg-accent/20 text-accent'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-500/20 text-red-400'
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-400'
      case 'Low':
        return 'bg-blue-500/20 text-blue-400'
      default:
        return 'bg-accent/20 text-accent'
    }
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Learning Roadmap</h1>
        </div>
        <p className="text-foreground/60">
          Curated industry-aligned courses based on your skill gaps. {filteredCourses.length} courses available
        </p>
      </div>

      {/* Search Bar */}
      <Card className="glass-effect p-4">
        <div className="flex items-center gap-2">
          <Search className="w-5 h-5 text-foreground/40" />
          <Input
            placeholder="Search courses..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="bg-transparent border-0 text-foreground placeholder:text-foreground/40"
          />
        </div>
      </Card>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Category Filter */}
        <Card className="glass-effect p-4">
          <p className="text-sm font-medium mb-3">Category</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-sm transition-all ${
                  selectedCategory === cat
                    ? 'bg-accent text-background'
                    : 'bg-card/50 border border-border hover:border-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Card>

        {/* Difficulty Filter */}
        <Card className="glass-effect p-4">
          <p className="text-sm font-medium mb-3">Difficulty</p>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTIES.map(diff => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1 rounded-full text-sm transition-all ${
                  selectedDifficulty === diff
                    ? 'bg-accent text-background'
                    : 'bg-card/50 border border-border hover:border-accent'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCourses.map(course => (
          <Card key={course.id} className="glass-effect p-6 hover:shadow-lg hover:shadow-accent/10 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-lg mb-1">{course.title}</h3>
                <p className="text-xs text-foreground/60">{course.platform}</p>
              </div>
              <button
                onClick={() => toggleBookmark(course.id)}
                className={`p-2 rounded-lg transition-all ${
                  bookmarked.has(course.id)
                    ? 'bg-accent/30 text-accent'
                    : 'bg-card/50 text-foreground/40 hover:text-accent'
                }`}
              >
                <Bookmark className={bookmarked.has(course.id) ? 'w-4 h-4 fill-current' : 'w-4 h-4'} />
              </button>
            </div>

            <p className="text-sm text-foreground/70 mb-4">{course.description}</p>

            <div className="space-y-3 mb-4">
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <Badge className={getDifficultyColor(course.difficulty)}>{course.difficulty}</Badge>
                <Badge className={getPriorityColor(course.priority)}>{course.priority} Priority</Badge>
              </div>

              {/* Skills Gained */}
              <div>
                <p className="text-xs font-medium text-foreground/60 mb-1">Skills:</p>
                <div className="flex flex-wrap gap-1">
                  {course.skillsGained.map((skill, idx) => (
                    <Badge key={idx} className="bg-primary/30 text-primary text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Time */}
              <div className="text-xs text-foreground/60">⏱ {course.estimatedTime}</div>
            </div>

            {/* Button */}
            <Button
              onClick={() => window.open(course.url, '_blank')}
              className="w-full bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:shadow-accent/20"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Start Learning
            </Button>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredCourses.length === 0 && (
        <Card className="glass-effect p-12 text-center">
          <BookOpen className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
          <p className="text-foreground/60">No courses found matching your filters</p>
        </Card>
      )}

      {/* Recommended Section */}
      {selectedCategory === 'All' && selectedDifficulty === 'All' && searchTerm === '' && (
        <Card className="glass-effect p-6 bg-gradient-to-r from-primary/10 to-accent/10">
          <h2 className="font-semibold mb-4">Recommended For You Based on Skill Gap</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[COURSES_DATA[2], COURSES_DATA[8], COURSES_DATA[5]].map((course, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-card/50 border border-border">
                <h3 className="font-medium text-sm mb-2">{course.title}</h3>
                <Badge className="bg-accent/30 text-accent text-xs">Recommended</Badge>
                <Button
                  onClick={() => window.open(course.url, '_blank')}
                  variant="outline"
                  className="w-full mt-3 text-xs"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Learn
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
