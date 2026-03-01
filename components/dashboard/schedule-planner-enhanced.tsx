'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, Plus, X } from 'lucide-react'
import { useState } from 'react'

interface ScheduledEvent {
  id: string
  date: string
  time: string
  type: 'interview' | 'test' | 'practice'
  title: string
}

export function SchedulePlannerEnhanced() {
  const [events, setEvents] = useState<ScheduledEvent[]>([
    {
      id: '1',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      type: 'interview',
      title: 'Mock Technical Interview'
    }
  ])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    type: 'interview' as const,
    title: ''
  })

  const handleAddEvent = () => {
    if (formData.date && formData.time && formData.title) {
      setEvents([...events, {
        id: Date.now().toString(),
        ...formData
      }])
      setFormData({ date: '', time: '', type: 'interview', title: '' })
      setShowModal(false)
    }
  }

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id))
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const currentDate = new Date()
  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const getEventColor = (type: string) => {
    switch(type) {
      case 'interview': return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      case 'test': return 'bg-green-500/20 text-green-300 border-green-500/30'
      case 'practice': return 'bg-purple-500/20 text-purple-300 border-purple-500/30'
      default: return 'bg-accent/20 text-accent border-accent/30'
    }
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Schedule Planner</h1>
        </div>
        <p className="text-foreground/60">Plan your interviews, tests, and practice sessions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">
                  {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h2>
                <Button size="sm" onClick={() => setShowModal(true)} className="gap-1">
                  <Plus className="w-4 h-4" />
                  Schedule
                </Button>
              </div>

              {/* Days of week header */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-xs font-semibold text-foreground/60 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {days.map(day => {
                  const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                  const dayEvents = events.filter(e => e.date === dateStr)
                  return (
                    <div
                      key={day}
                      className="aspect-square p-1 rounded-lg border border-border/30 bg-card/20 hover:border-accent/30 cursor-pointer relative"
                    >
                      <span className="text-xs font-semibold">{day}</span>
                      {dayEvents.length > 0 && (
                        <div className="mt-1 space-y-1">
                          {dayEvents.map(event => (
                            <div key={event.id} className="text-xs bg-accent/20 rounded px-1 py-0.5 truncate">
                              {event.time}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </Card>
        </div>

        {/* Upcoming Events */}
        <div>
          <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50 sticky top-8">
            <h3 className="text-lg font-bold mb-4">Upcoming Events</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {events.length === 0 ? (
                <p className="text-sm text-foreground/50">No scheduled events</p>
              ) : (
                events
                  .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())
                  .map(event => (
                    <div key={event.id} className={`p-3 rounded-lg border ${getEventColor(event.type)}`}>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="font-semibold text-sm">{event.title}</p>
                          <div className="flex items-center gap-1 mt-1 text-xs">
                            <Calendar className="w-3 h-3" />
                            {new Date(event.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1 mt-1 text-xs">
                            <Clock className="w-3 h-3" />
                            {event.time}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteEvent(event.id)}
                          className="h-6 w-6 p-0 hover:bg-red-500/20"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </Badge>
                    </div>
                  ))
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Schedule Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <Card className="p-8 bg-card max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-6">Schedule Event</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold block mb-2">Title</label>
                <input
                  type="text"
                  placeholder="e.g., Mock Interview"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 bg-card/50 border border-border rounded-lg text-foreground"
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 bg-card/50 border border-border rounded-lg text-foreground"
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-2">Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-3 py-2 bg-card/50 border border-border rounded-lg text-foreground"
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-2">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  className="w-full px-3 py-2 bg-card/50 border border-border rounded-lg text-foreground"
                >
                  <option value="interview">Interview</option>
                  <option value="test">Test</option>
                  <option value="practice">Practice</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <Button onClick={handleAddEvent} className="flex-1 bg-gradient-to-r from-primary to-accent">
                  Schedule
                </Button>
                <Button onClick={() => setShowModal(false)} variant="outline" className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
