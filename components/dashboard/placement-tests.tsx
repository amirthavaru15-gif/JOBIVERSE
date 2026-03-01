'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Code, Users } from 'lucide-react'

interface TestResource {
  title: string
  description: string
  icon: React.ReactNode
  links: { title: string; url: string }[]
  status: 'completed' | 'in-progress' | 'pending'
}

export function PlacementTests() {
  const tests: TestResource[] = [
    {
      title: 'Aptitude Test',
      description: 'Quantitative Aptitude, Logical Reasoning, Verbal Ability',
      icon: <BookOpen className="w-6 h-6 text-accent" />,
      links: [
        { title: 'IndiaBix - Aptitude Practice', url: 'https://www.indiabix.com/' },
        { title: 'PrepInsta - Aptitude Questions', url: 'https://prepinsta.com/' },
      ],
      status: 'pending',
    },
    {
      title: 'Technical Test',
      description: 'Coding Problems, Data Structures, Algorithm',
      icon: <Code className="w-6 h-6 text-accent" />,
      links: [
        { title: 'LeetCode - Coding Challenges', url: 'https://leetcode.com/' },
        { title: 'GeeksforGeeks - DSA', url: 'https://www.geeksforgeeks.org/' },
      ],
      status: 'in-progress',
    },
    {
      title: 'HR Interview Test',
      description: 'HR Questions, Behavioral, Communication Skills',
      icon: <Users className="w-6 h-6 text-accent" />,
      links: [
        { title: 'InterviewBit - Interview Prep', url: 'https://interviewbit.com/' },
        { title: 'AmbitionBox - Interview QA', url: 'https://www.ambitionbox.com/interviews' },
      ],
      status: 'pending',
    },
  ]

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Placement Simulation Tests</h1>
        <p className="text-foreground/60">Prepare for placements with curated resources and practice tests</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tests.map((test, index) => (
          <Card key={index} className="p-6 border-primary/20 hover:border-primary/40 transition">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {test.icon}
                <div>
                  <h3 className="text-lg font-bold">{test.title}</h3>
                  <p className="text-sm text-foreground/60">{test.description}</p>
                </div>
              </div>
              <Badge
                variant="outline"
                className={`${
                  test.status === 'completed'
                    ? 'bg-green-500/20 border-green-500/50 text-green-400'
                    : test.status === 'in-progress'
                    ? 'bg-accent/20 border-accent/50 text-accent'
                    : 'bg-primary/20 border-primary/50 text-primary'
                }`}
              >
                {test.status.replace('-', ' ')}
              </Badge>
            </div>

            <div className="space-y-3">
              {test.links.map((link, linkIndex) => (
                <Button
                  key={linkIndex}
                  variant="outline"
                  className="w-full justify-start border-primary/30 hover:border-accent hover:bg-accent/10"
                  onClick={() => window.open(link.url, '_blank')}
                >
                  {link.title}
                </Button>
              ))}
            </div>

            <Button className="w-full mt-4 bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20">
              Start {test.title}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
