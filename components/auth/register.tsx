'use client'

import { useState } from 'react'
import { useAuth, type UserRole } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface RegisterProps {
  onSuccess: () => void
  onSwitchToLogin: () => void
}

export function RegisterComponent({ onSuccess, onSwitchToLogin }: RegisterProps) {
  const { register, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' as UserRole,
    gender: '',
    background: '',
  })
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (!formData.gender || !formData.background) {
      setError('Please fill all fields')
      return
    }

    try {
      await register(
        formData.fullName,
        formData.email,
        formData.password,
        formData.role,
        formData.gender,
        formData.background
      )
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed')
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 border-primary/20 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Create Account</h1>
          <p className="text-foreground/60 text-sm">Join JOBIVERSE</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <Input
              name="fullName"
              placeholder="Your name"
              value={formData.fullName}
              onChange={handleInputChange}
              required
              className="bg-card/50 border-primary/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <Input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="bg-card/50 border-primary/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <Input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
              required
              className="bg-card/50 border-primary/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <Input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              className="bg-card/50 border-primary/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <Select value={formData.role} onValueChange={(value) => setFormData((prev) => ({ ...prev, role: value as UserRole }))}>
              <SelectTrigger className="bg-card/50 border-primary/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="recruiter">Recruiter</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <Select value={formData.gender} onValueChange={(value) => setFormData((prev) => ({ ...prev, gender: value }))}>
              <SelectTrigger className="bg-card/50 border-primary/30">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Background Address</label>
            <Input
              name="background"
              placeholder="Your city/region"
              value={formData.background}
              onChange={handleInputChange}
              required
              className="bg-card/50 border-primary/30"
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20"
          >
            {isLoading ? 'Creating account...' : 'Register'}
          </Button>
        </form>

        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-center text-sm text-foreground/60 mb-3">
            Already have an account?
          </p>
          <Button
            variant="outline"
            onClick={onSwitchToLogin}
            className="w-full border-primary/30 hover:bg-primary/10"
          >
            Login Instead
          </Button>
        </div>
      </Card>
    </div>
  )
}
