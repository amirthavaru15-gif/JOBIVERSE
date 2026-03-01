'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface LoginProps {
  onSuccess: () => void
  onSwitchToRegister: () => void
}

export function LoginComponent({ onSuccess, onSwitchToRegister }: LoginProps) {
  const { login, isLoading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    try {
      await login(email, password)
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 border-primary/20">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">JOBIVERSE</h1>
          <p className="text-foreground/60">Predict. Prepare. Place.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-card/50 border-primary/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-center text-sm text-foreground/60 mb-4">
            Don't have an account?
          </p>
          <Button
            variant="outline"
            onClick={onSwitchToRegister}
            className="w-full border-primary/30 hover:bg-primary/10"
          >
            Register Now
          </Button>
        </div>

        <div className="mt-6 p-4 bg-card/30 rounded-lg border border-primary/20">
          <p className="text-xs text-foreground/50">Demo Admin:</p>
          <p className="text-xs text-foreground/50">Email: amirthavarshini@admin.com</p>
          <p className="text-xs text-foreground/50">Pass: admin123</p>
        </div>
      </Card>
    </div>
  )
}
