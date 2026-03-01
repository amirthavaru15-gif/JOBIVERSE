'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FileText, Download, Check, TrendingUp } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'
import { useState } from 'react'
import { generateResumePDF, generateResumePDFAsText } from '@/lib/pdf-generator'

const PROFILES = {
  Beginner: {
    score: 62,
    newScore: 85,
    improvements: [
      'Add quantified impact metrics to project descriptions',
      'Include relevant certifications and online courses',
      'Enhance technical skills section with proficiency levels',
      'Add measurable achievements and KPIs',
      'Improve action verb usage in bullet points'
    ],
    impact: '+23%'
  },
  Intermediate: {
    score: 78,
    newScore: 92,
    improvements: [
      'Highlight system design and architecture experience',
      'Add production metrics and scaling achievements',
      'Include open-source contributions and GitHub links',
      'Emphasize leadership and mentorship experience',
      'Add technical speaking and publication experience'
    ],
    impact: '+14%'
  },
  Advanced: {
    score: 88,
    newScore: 96,
    improvements: [
      'Showcase patent and proprietary system contributions',
      'Highlight research publications and academic contributions',
      'Add industry certifications and advanced credentials',
      'Emphasize strategic technical leadership impact',
      'Include awards, recognitions, and speaking engagements'
    ],
    impact: '+8%'
  }
}

export function ResumeImprovementsEnhanced() {
  const { user } = useAuth()
  const [selectedProfile, setSelectedProfile] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner')
  const profile = PROFILES[selectedProfile]
  const [downloadFormat, setDownloadFormat] = useState<'html' | 'text'>('text')

  const handleDownload = () => {
    if (downloadFormat === 'html') {
      generateResumePDF(user?.fullName || 'User', selectedProfile)
    } else {
      generateResumePDFAsText(user?.fullName || 'User', selectedProfile)
    }
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Resume Improvements</h1>
        </div>
        <p className="text-foreground/60">AI-powered suggestions to enhance your resume for ATS and recruiters</p>
      </div>

      {/* Profile Selection */}
      <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50">
        <h2 className="text-lg font-bold mb-4">Select Your Profile Level</h2>
        <div className="grid grid-cols-3 gap-4">
          {(['Beginner', 'Intermediate', 'Advanced'] as const).map(level => (
            <Card
              key={level}
              onClick={() => setSelectedProfile(level)}
              className={`p-4 cursor-pointer transition-all ${
                selectedProfile === level
                  ? 'border-accent bg-accent/10'
                  : 'border-border/50 hover:border-accent/30'
              }`}
            >
              <p className="font-bold text-center mb-2">{level}</p>
              <p className="text-xs text-foreground/60 text-center">
                {level === 'Beginner' && 'Fresh graduate / 0-1 years'}
                {level === 'Intermediate' && '1-3 years experience'}
                {level === 'Advanced' && '3+ years experience'}
              </p>
            </Card>
          ))}
        </div>
      </Card>

      {/* Score Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50">
          <p className="text-sm text-foreground/60 mb-2">Current Resume Score</p>
          <p className="text-4xl font-bold text-accent mb-2">{profile.score}/100</p>
          <Badge variant="outline" className="border-accent/30">Average ATS Score</Badge>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50">
          <p className="text-sm text-foreground/60 mb-2">Improved Resume Score</p>
          <p className="text-4xl font-bold text-green-400 mb-2">{profile.newScore}/100</p>
          <Badge className="bg-green-500/20 text-green-300">After Improvements</Badge>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50">
          <p className="text-sm text-foreground/60 mb-2">Placement Impact</p>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-bold text-accent">{profile.impact}</p>
            <TrendingUp className="w-6 h-6 text-accent" />
          </div>
          <Badge className="bg-accent/20 text-accent">Probability Increase</Badge>
        </Card>
      </div>

      {/* Improvements List */}
      <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50">
        <h2 className="text-lg font-bold mb-4">Top Improvements for Your Profile</h2>
        <div className="space-y-3">
          {profile.improvements.map((improvement, idx) => (
            <div key={idx} className="flex gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
              <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-foreground">{improvement}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Download Section */}
      <Card className="p-6 bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-xl border border-accent/30">
        <h2 className="text-lg font-bold mb-4">Download Improved Resume</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold mb-3">Select Format:</p>
            <div className="flex gap-3">
              <Button
                onClick={() => setDownloadFormat('text')}
                className={`flex-1 ${
                  downloadFormat === 'text'
                    ? 'bg-primary text-background'
                    : 'bg-card/50 text-foreground border border-border hover:bg-card/80'
                }`}
              >
                📄 Text (.txt)
              </Button>
              <Button
                onClick={() => setDownloadFormat('html')}
                className={`flex-1 ${
                  downloadFormat === 'html'
                    ? 'bg-primary text-background'
                    : 'bg-card/50 text-foreground border border-border hover:bg-card/80'
                }`}
              >
                🌐 HTML (.html)
              </Button>
            </div>
          </div>

          <div className="p-4 bg-card/50 rounded-lg border border-border/50">
            <p className="text-sm text-foreground/70 mb-3">
              {downloadFormat === 'text'
                ? 'Plain text format - Copy and paste anywhere'
                : 'Formatted HTML - Open in browser or email as attachment'}
            </p>
          </div>

          <Button
            onClick={handleDownload}
            className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20 text-lg py-6"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Improved Resume ({downloadFormat.toUpperCase()})
          </Button>

          <p className="text-xs text-foreground/50 text-center">
            Your improved resume is ready to download. Replace your current resume with this version for better ATS compatibility and recruiter engagement.
          </p>
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-6 bg-card/50 backdrop-blur-xl border border-border/50">
        <h2 className="text-lg font-bold mb-4">Pro Tips for Maximum Impact</h2>
        <ul className="space-y-2 text-foreground/70">
          <li>• Use the downloaded resume for all job applications</li>
          <li>• Tailor the resume for specific job descriptions</li>
          <li>• Include quantifiable metrics for all achievements</li>
          <li>• Keep formatting consistent and ATS-friendly</li>
          <li>• Update your LinkedIn profile to match your resume</li>
        </ul>
      </Card>
    </div>
  )
}
