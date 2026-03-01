'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'

export type UserRole = 'student' | 'recruiter' | 'admin'

export interface User {
  id: string
  fullName: string
  email: string
  role: UserRole
  gender?: string
  background?: string
  createdAt: Date
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (fullName: string, email: string, password: string, role: UserRole, gender: string, background: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Check localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('jobiverse_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Check for admin
      if (email === 'amirthavarshini@admin.com' && password === 'admin123') {
        const adminUser: User = {
          id: 'admin-001',
          fullName: 'Amirthavarshini',
          email: email,
          role: 'admin',
          createdAt: new Date(),
        }
        setUser(adminUser)
        localStorage.setItem('jobiverse_user', JSON.stringify(adminUser))
        return
      }

      // Get registered users from localStorage
      const allUsers = JSON.parse(localStorage.getItem('jobiverse_users') || '[]')
      const foundUser = allUsers.find((u: any) => u.email === email && u.password === password)

      if (foundUser) {
        const loggedInUser: User = {
          id: foundUser.id,
          fullName: foundUser.fullName,
          email: foundUser.email,
          role: foundUser.role,
          gender: foundUser.gender,
          background: foundUser.background,
          createdAt: new Date(foundUser.createdAt),
        }
        setUser(loggedInUser)
        localStorage.setItem('jobiverse_user', JSON.stringify(loggedInUser))
      } else {
        throw new Error('Invalid email or password')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (fullName: string, email: string, password: string, role: UserRole, gender: string, background: string) => {
    setIsLoading(true)
    try {
      const allUsers = JSON.parse(localStorage.getItem('jobiverse_users') || '[]')
      
      if (allUsers.find((u: any) => u.email === email)) {
        throw new Error('Email already registered')
      }

      const newUser = {
        id: `user-${Date.now()}`,
        fullName,
        email,
        password,
        role,
        gender,
        background,
        createdAt: new Date().toISOString(),
      }

      allUsers.push(newUser)
      localStorage.setItem('jobiverse_users', JSON.stringify(allUsers))

      const user: User = {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
        gender: newUser.gender,
        background: newUser.background,
        createdAt: new Date(newUser.createdAt),
      }

      setUser(user)
      localStorage.setItem('jobiverse_user', JSON.stringify(user))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('jobiverse_user')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
