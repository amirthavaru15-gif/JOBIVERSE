'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Download, FileText, Zap } from 'lucide-react'
import { generateResumeImprovements, getImprovedResumeTemplate, downloadResumeHTML, downloadResumeText } from '@/lib/resume-generator'

const PROFILE_TYPES = [
  { id: 'beginner', label: 'Beginner CSE Student', icon: '🎓' },
  { id: 'intermediate', label: 'Full Stack Developer', icon: '💻' },
  { id: 'advanced', label: 'All-Rounder Profile', icon: '⭐' },
]

export function ResumeImprovements() {
  const [selectedProfile, setSelectedProfile] = useState('beginner')
  const [downloadFormat, setDownloadFormat] = useState('html')
  const [isDownloading, setIsDownloading] = useState(false)

  const improvements = generateResumeImprovements(selectedProfile)
  const resumeTemplate = getImprovedResumeTemplate(selectedProfile)

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      if (downloadFormat === 'html') {
        downloadResumeHTML(resumeTemplate, `Improved-Resume-${selectedProfile}`)
      } else {
        downloadResumeText(resumeTemplate, `Improved-Resume-${selectedProfile}`)
      }
      console.log('[v0] Download initiated successfully')
    } catch (error) {
      console.error('[v0] Download failed:', error)
      alert('Download failed. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Profile Selection */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Select Your Profile Type</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PROFILE_TYPES.map(profile => (
            <button
              key={profile.id}
              onClick={() => setSelectedProfile(profile.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedProfile === profile.id
                  ? 'border-accent bg-accent/10'
                  : 'border-border hover:border-accent/50'
              }`}
            >
              <div className="text-2xl mb-2">{profile.icon}</div>
              <p className="text-sm font-medium">{profile.label}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Improvement Overview */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold gradient-text mb-2">{improvements.title}</h2>
            <p className="text-foreground/60">{improvements.timeline} to complete</p>
          </div>
          <Badge className="bg-accent/30 text-accent text-lg px-3 py-2">
            {improvements.currentScore} → {improvements.targetScore}
          </Badge>
        </div>
        <p className="text-sm text-accent font-semibold">{improvements.expectedResult}</p>
      </Card>

      {/* Detailed Improvements */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          Recommended Improvements
        </h2>
        <div className="space-y-4">
          {improvements.suggestions.map((suggestion: any, idx: number) => (
            <div key={idx} className="p-4 rounded-lg bg-card/50 border border-border">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-medium">{suggestion.category}</h3>
                <Badge className="bg-accent/30 text-accent text-xs">{suggestion.impact}</Badge>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-foreground/60">Current:</p>
                  <p className="text-sm">{suggestion.before}</p>
                </div>
                <div>
                  <p className="text-xs text-accent font-medium">Improved:</p>
                  <p className="text-sm text-accent">{suggestion.after}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Download Section */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-accent/10 to-primary/10">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Download className="w-5 h-5 text-accent" />
          Download Improved Resume
        </h2>

        <div className="space-y-4">
          {/* Format Selection */}
          <div>
            <p className="text-sm font-medium mb-3">Select Download Format</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDownloadFormat('html')}
                className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                  downloadFormat === 'html'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <FileText className="w-4 h-4 mx-auto mb-1" />
                HTML (Best for Email)
              </button>
              <button
                onClick={() => setDownloadFormat('text')}
                className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                  downloadFormat === 'text'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <FileText className="w-4 h-4 mx-auto mb-1" />
                Plain Text
              </button>
            </div>
          </div>

          {/* Download Button */}
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full bg-gradient-to-r from-accent to-primary text-background hover:shadow-lg hover:shadow-accent/30 font-semibold py-6"
          >
            <Download className="w-5 h-5 mr-2" />
            {isDownloading ? 'Generating Resume...' : `Download ${downloadFormat.toUpperCase()} Resume`}
          </Button>

          {/* Preview Info */}
          <div className="p-4 rounded-lg bg-card/50 border border-border/50">
            <p className="text-xs text-foreground/60 mb-2">What's Included:</p>
            <ul className="text-xs space-y-1">
              <li>✓ AI-optimized professional summary</li>
              <li>✓ Enhanced technical skills section</li>
              <li>✓ Quantified project achievements</li>
              <li>✓ ATS-friendly formatting</li>
              <li>✓ Industry best practices applied</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Pro Tips */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-3">Pro Tips for Best Results</h2>
        <div className="space-y-2 text-sm">
          <div className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Customize all placeholders with your actual information</span>
          </div>
          <div className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Add quantifiable metrics to every achievement (numbers matter!)</span>
          </div>
          <div className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Include links to GitHub, portfolio, and live projects</span>
          </div>
          <div className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Use specific technologies rather than generic skills</span>
          </div>
          <div className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Keep resume to 1 page for beginners, 1-2 pages for experienced</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
