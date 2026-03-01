'use client'

import { Logo } from './logo'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  TrendingUp,
  FileText,
  Target,
  Brain,
  Video,
  BookOpen,
  Users,
  Settings,
  LogOut,
  Zap,
  MessageCircle,
  Award,
  Shield,
  BarChart3,
  AlertCircle,
  Cpu,
  GraduationCap,
  Flame,
  Calendar,
  Moon,
  Sun,
} from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'
import { useTheme } from '@/contexts/theme-context'

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const studentMenuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'career-twin', label: 'JOBIVERSE AI Twin', icon: Brain },
    { id: 'skill-gap', label: 'Skill Gap', icon: TrendingUp },
    { id: 'resume', label: 'Resume Analysis', icon: FileText },
    { id: 'placement-tests', label: 'Placement Tests', icon: Target },
    { id: 'stress-test', label: 'Stress Test', icon: Flame },
    { id: 'schedule', label: 'Schedule Planner', icon: Calendar },
    { id: 'courses', label: 'Courses & Learning', icon: GraduationCap },
    { id: 'placement-simulation', label: 'Placement Simulation', icon: Cpu },
    { id: 'placement', label: 'Placement Probability', icon: Target },
    { id: 'interview', label: 'Mock Interview', icon: Video },
    { id: 'roadmap', label: 'Learning Roadmap', icon: BookOpen },
    { id: 'skill-roi', label: 'Skill ROI', icon: BarChart3 },
    { id: 'failure-recovery', label: 'Recovery Plan', icon: AlertCircle },
    { id: 'mentor', label: 'AI Mentor', icon: MessageCircle },
    { id: 'passport', label: 'Skill Passport', icon: Award },
    { id: 'peer-benchmark', label: 'Peer Benchmark', icon: Users },
    { id: 'bias-test', label: 'Ethical AI Test', icon: Shield },
  ]

  const recruiterMenuItems = [
    { id: 'recruiter', label: 'Recruiter Dashboard', icon: Users },
  ]

  const adminMenuItems = [
    { id: 'admin', label: 'Admin Dashboard', icon: Settings },
  ]

  const getMenuItems = () => {
    if (user?.role === 'admin') return adminMenuItems
    if (user?.role === 'recruiter') return recruiterMenuItems
    return studentMenuItems
  }

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border p-6 flex flex-col h-screen overflow-y-auto">
      {/* Logo */}
      <div className="mb-8">
        <Logo />
      </div>

      {/* User Info */}
      <div className="mb-8 p-3 bg-card/30 rounded-lg border border-primary/20">
        <p className="text-xs text-foreground/60">Logged in as:</p>
        <p className="font-bold text-sm truncate">{user?.fullName}</p>
        <p className="text-xs text-accent capitalize">{user?.role}</p>
      </div>

      {/* Navigation Section */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-3">
          {user?.role === 'admin' ? 'Admin' : user?.role === 'recruiter' ? 'Recruiter' : 'Student'} Tools
        </h3>
        <nav className="space-y-1">
          {getMenuItems().map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                variant={currentPage === item.id ? 'default' : 'ghost'}
                className={`w-full justify-start gap-2 ${
                  currentPage === item.id
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </Button>
            )
          })}
        </nav>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom Actions */}
      <div className="space-y-2 pt-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/10"
        >
          <Zap className="w-4 h-4" />
          <span className="text-sm">Premium</span>
        </Button>
        <Button
          onClick={toggleTheme}
          variant="ghost"
          className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/10"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span className="text-sm">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </Button>
        <Button
          onClick={logout}
          variant="ghost"
          className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Logout</span>
        </Button>
      </div>
    </div>
  )
}
