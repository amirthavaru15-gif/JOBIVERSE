'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, AlertCircle, CheckCircle2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface ScheduleEvent {
  id: number
  title: string
  date: string
  time: string
  type: 'interview' | 'test' | 'preparation' | 'review'
  status: 'scheduled' | 'completed' | 'rescheduled'
}

export function SchedulePlanner() {
  const [events, setEvents] = useState<ScheduleEvent[]>([
    {
      id: 1,
      title: 'Mock Interview Round 1',
      date: '2024-03-15',
      time: '10:00 AM',
      type: 'interview',
      status: 'scheduled',
    },
    {
      id: 2,
      title: 'Technical Test Preparation',
      date: '2024-03-16',
      time: '2:00 PM',
      type: 'preparation',
      status: 'scheduled',
    },
    {
      id: 3,
      title: 'Aptitude Practice',
      date: '2024-03-17',
      time: '3:30 PM',
      type: 'test',
      status: 'scheduled',
    },
    {
      id: 4,
      title: 'HR Interview Round',
      date: '2024-03-18',
      time: '11:00 AM',
      type: 'interview',
      status: 'scheduled',
    },
  ])

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'interview':
        return 'bg-accent/20 border-accent/50 text-accent'
      case 'test':
        return 'bg-primary/20 border-primary/50 text-primary'
      case 'preparation':
        return 'bg-green-500/20 border-green-500/50 text-green-400'
      default:
        return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />
      case 'rescheduled':
        return <AlertCircle className="w-4 h-4 text-yellow-400" />
      default:
        return <Clock className="w-4 h-4 text-accent" />
    }
  }

  const handleReschedule = (id: number) => {
    setEvents(
      events.map((e) =>
        e.id === id ? { ...e, status: 'rescheduled' as const } : e
      )
    )
  }

  const upcomingEvents = events.filter((e) => e.status !== 'completed').slice(0, 5)

  return (
    <div className="p-8 space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Schedule Planner</h1>
        </div>
        <p className="text-foreground/60">Manage your placement journey timeline</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-6 border-primary/20">
            <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-4 rounded-lg border border-primary/20 hover:border-primary/40 transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold flex items-center gap-2">
                        {getStatusIcon(event.status)}
                        {event.title}
                      </h3>
                      <p className="text-sm text-foreground/60 mt-1">
                        {event.date} at {event.time}
                      </p>
                    </div>
                    <Badge variant="outline" className={`${getTypeColor(event.type)}`}>
                      {event.type}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    {event.status === 'scheduled' && (
                      <>
                        <Button size="sm" variant="outline" className="text-xs border-primary/30 hover:bg-primary/10">
                          Confirm
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs border-primary/30 hover:bg-primary/10"
                          onClick={() => handleReschedule(event.id)}
                        >
                          Reschedule
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-6 border-primary/20">
            <h3 className="font-bold mb-4">Weekly Plan</h3>
            <div className="space-y-2">
              <div className="p-3 bg-accent/10 rounded-lg border border-accent/30">
                <p className="font-bold text-sm text-accent">Monday</p>
                <p className="text-xs text-foreground/60 mt-1">Aptitude Practice</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg border border-primary/30">
                <p className="font-bold text-sm text-primary">Tuesday</p>
                <p className="text-xs text-foreground/60 mt-1">Technical Prep</p>
              </div>
              <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/30">
                <p className="font-bold text-sm text-green-400">Wednesday</p>
                <p className="text-xs text-foreground/60 mt-1">Mock Interview</p>
              </div>
              <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/30">
                <p className="font-bold text-sm text-yellow-400">Thursday</p>
                <p className="text-xs text-foreground/60 mt-1">Resume Review</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg border border-accent/30">
                <p className="font-bold text-sm text-accent">Friday</p>
                <p className="text-xs text-foreground/60 mt-1">HR Prep</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-primary/20">
            <h3 className="font-bold mb-4">Quick Add</h3>
            <Button className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20">
              Schedule Interview
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
