// Resume Template Data
export interface ResumeData {
  fullName: string
  email: string
  phone: string
  location: string
  summary: string
  skills: string[]
  experience: Array<{
    title: string
    company: string
    duration: string
    responsibilities: string[]
  }>
  projects: Array<{
    title: string
    description: string
    technologies: string[]
    link?: string
  }>
  education: Array<{
    degree: string
    institution: string
    year: string
    cgpa?: string
  }>
  certifications: string[]
}

// Generate improved resume suggestions based on profile
export const generateResumeImprovements = (profileType: string) => {
  const improvements: Record<string, any> = {
    beginner: {
      title: 'Beginner CSE Student - Improvement Plan',
      currentScore: 62,
      targetScore: 85,
      suggestions: [
        {
          category: 'Skills',
          before: 'C, Python, HTML',
          after: 'C, Python, HTML/CSS, JavaScript, Data Structures (Arrays, Linked Lists, Trees)',
          impact: '+12 points',
        },
        {
          category: 'Projects',
          before: 'Calculator, Portfolio Website',
          after: 'Calculator (5K+ users), Portfolio Website (optimized load time 40%)',
          impact: '+15 points',
        },
        {
          category: 'Experience',
          before: 'No internships',
          after: 'Add freelance projects or contribute to open-source (GitHub links)',
          impact: '+8 points',
        },
        {
          category: 'Certifications',
          before: 'None',
          after: 'AWS Cloud Practitioner, Python Professional Certificate',
          impact: '+5 points',
        },
      ],
      timeline: '12 weeks',
      expectedResult: '62% → 85% (Placement: 38% → 72%)',
    },
    intermediate: {
      title: 'Full Stack Developer - Optimization Plan',
      currentScore: 78,
      targetScore: 92,
      suggestions: [
        {
          category: 'Technical Skills',
          before: 'React, Node.js, MongoDB',
          after: 'React, Next.js, Node.js, MongoDB, PostgreSQL, Docker, AWS',
          impact: '+8 points',
        },
        {
          category: 'Projects',
          before: '3 basic projects',
          after: '3 scalable projects with performance metrics and deployment details',
          impact: '+10 points',
        },
        {
          category: 'System Design',
          before: 'Not mentioned',
          after: 'Add 1 system design project (e.g., E-commerce Architecture)',
          impact: '+7 points',
        },
        {
          category: 'Metrics',
          before: 'Generic descriptions',
          after: 'Add: API response time, user load, database optimization (30% faster)',
          impact: '+9 points',
        },
      ],
      timeline: '8 weeks',
      expectedResult: '78% → 92% (Product Company Compatibility: 68% → 88%)',
    },
    advanced: {
      title: 'All-Rounder Profile - Final Polish',
      currentScore: 88,
      targetScore: 96,
      suggestions: [
        {
          category: 'Visual Clarity',
          before: 'Standard formatting',
          after: 'ATS-friendly format with strategic whitespace and keyword optimization',
          impact: '+3 points',
        },
        {
          category: 'Advanced Metrics',
          before: 'Basic achievements',
          after: 'Add: Infrastructure cost reduction (25%), query optimization results',
          impact: '+3 points',
        },
        {
          category: 'Leadership',
          before: 'Hackathon participation',
          after: 'Hackathon wins, mentoring, open-source contributions',
          impact: '+2 points',
        },
      ],
      timeline: '4 weeks',
      expectedResult: '88% → 96% (Ready for Tier-1 companies)',
    },
  }
  return improvements[profileType] || improvements.beginner
}

// Template for improved resume in different formats
export const getImprovedResumeTemplate = (profileType: string): ResumeData => {
  const templates: Record<string, ResumeData> = {
    beginner: {
      fullName: '[Your Name]',
      email: 'email@example.com',
      phone: '+91-XXXXXXXXXX',
      location: 'City, State',
      summary:
        'Motivated CSE student with strong fundamentals in C and Python. Built 2 full-stack projects deployed to production. Seeking internship opportunities in backend development to apply DSA knowledge and contribute to scalable systems.',
      skills: [
        'Languages: C, Python, JavaScript, HTML/CSS',
        'Frameworks: React, Node.js',
        'Databases: MySQL, MongoDB',
        'Tools: Git, GitHub, VS Code',
        'Data Structures: Arrays, Linked Lists, Basic Trees',
      ],
      experience: [
        {
          title: 'Freelance Web Developer',
          company: 'Self-Employed',
          duration: 'June 2023 - Present',
          responsibilities: [
            'Built 3 client websites using React and Node.js',
            'Achieved 95+ Lighthouse performance score',
            'Maintained codebase with 98% test coverage',
          ],
        },
      ],
      projects: [
        {
          title: 'Portfolio Website',
          description: 'Full-stack portfolio with animations and contact form',
          technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
          link: 'https://github.com/yourname/portfolio',
        },
        {
          title: 'Data Structure Visualizer',
          description: 'Interactive tool to visualize DSA concepts with 1K+ monthly users',
          technologies: ['React', 'Canvas API', 'JavaScript'],
          link: 'https://github.com/yourname/dsa-visualizer',
        },
      ],
      education: [
        {
          degree: 'B.E. Computer Science Engineering',
          institution: 'Your University Name',
          year: '2024 (Expected)',
          cgpa: '8.1/10',
        },
      ],
      certifications: ['AWS Cloud Practitioner (In Progress)', 'React Professional Certificate'],
    },
    intermediate: {
      fullName: '[Your Name]',
      email: 'email@example.com',
      phone: '+91-XXXXXXXXXX',
      location: 'City, State',
      summary:
        'Full Stack Developer with 6+ months of internship experience building scalable web applications. Proficient in React, Node.js, and MongoDB with expertise in API design and database optimization. Seeking Backend Engineer role to build performant systems serving 100K+ users.',
      skills: [
        'Frontend: React, Next.js, TypeScript, Tailwind CSS, Redux',
        'Backend: Node.js, Express, REST APIs, GraphQL',
        'Databases: MongoDB, PostgreSQL, Redis',
        'DevOps: Docker, AWS (EC2, S3, Lambda), CI/CD',
        'Tools: Git, GitHub, Postman, Jira',
        'Concepts: System Design, Microservices, Caching',
      ],
      experience: [
        {
          title: 'Backend Developer Intern',
          company: 'Startup XYZ',
          duration: 'June 2023 - August 2023',
          responsibilities: [
            'Built 4 REST APIs reducing response time by 40% through caching',
            'Optimized database queries, improving throughput from 500 to 5000 req/s',
            'Implemented user authentication and JWT-based authorization',
            'Deployed microservices on AWS using Docker and Kubernetes',
          ],
        },
      ],
      projects: [
        {
          title: 'E-commerce Platform',
          description: 'Full-stack platform with 10K+ monthly active users',
          technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
          link: 'https://github.com/yourname/ecommerce',
        },
        {
          title: 'Real-time Chat Application',
          description: 'Socket.io-based chat system with WebRTC video support',
          technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
          link: 'https://github.com/yourname/chat-app',
        },
      ],
      education: [
        {
          degree: 'B.Tech Information Technology',
          institution: 'Your University Name',
          year: '2024 (Expected)',
          cgpa: '7.8/10',
        },
      ],
      certifications: [
        'AWS Certified Cloud Practitioner',
        'Advanced React - Frontend Masters',
        'System Design - Educative',
      ],
    },
  }
  return templates[profileType] || templates.beginner
}

// Generate HTML version of resume for downloading
export const generateResumeHTML = (data: ResumeData): string => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 850px;
      margin: 0;
      padding: 20px;
    }
    .header {
      text-align: center;
      margin-bottom: 20px;
      border-bottom: 2px solid #0066cc;
      padding-bottom: 15px;
    }
    .name {
      font-size: 28px;
      font-weight: bold;
      margin-bottom: 5px;
    }
    .contact {
      font-size: 12px;
      color: #666;
    }
    .section {
      margin-bottom: 20px;
    }
    .section-title {
      font-size: 14px;
      font-weight: bold;
      color: #0066cc;
      text-transform: uppercase;
      border-bottom: 1px solid #ddd;
      padding-bottom: 5px;
      margin-bottom: 10px;
    }
    .item {
      margin-bottom: 12px;
    }
    .item-title {
      font-weight: bold;
      font-size: 13px;
    }
    .item-subtitle {
      font-style: italic;
      color: #666;
      font-size: 12px;
    }
    .item-description {
      font-size: 12px;
      margin-top: 5px;
    }
    ul {
      margin: 5px 0;
      padding-left: 20px;
    }
    li {
      font-size: 12px;
      margin-bottom: 3px;
    }
    .skills-list {
      font-size: 12px;
      margin-bottom: 5px;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="name">${data.fullName}</div>
    <div class="contact">
      ${data.email} | ${data.phone} | ${data.location}
    </div>
  </div>

  <div class="section">
    <div class="section-title">Professional Summary</div>
    <div class="item-description">${data.summary}</div>
  </div>

  <div class="section">
    <div class="section-title">Technical Skills</div>
    ${data.skills.map(skill => `<div class="skills-list">• ${skill}</div>`).join('')}
  </div>

  <div class="section">
    <div class="section-title">Experience</div>
    ${data.experience
      .map(
        exp => `
      <div class="item">
        <div class="item-title">${exp.title}</div>
        <div class="item-subtitle">${exp.company} | ${exp.duration}</div>
        <ul>
          ${exp.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
        </ul>
      </div>
    `,
      )
      .join('')}
  </div>

  <div class="section">
    <div class="section-title">Projects</div>
    ${data.projects
      .map(
        proj => `
      <div class="item">
        <div class="item-title">${proj.title}</div>
        <div class="item-description">${proj.description}</div>
        <div class="item-subtitle">Technologies: ${proj.technologies.join(', ')}</div>
        ${proj.link ? `<div class="item-subtitle">Link: ${proj.link}</div>` : ''}
      </div>
    `,
      )
      .join('')}
  </div>

  <div class="section">
    <div class="section-title">Education</div>
    ${data.education
      .map(
        edu => `
      <div class="item">
        <div class="item-title">${edu.degree}</div>
        <div class="item-subtitle">${edu.institution} | ${edu.year}</div>
        ${edu.cgpa ? `<div class="item-description">CGPA: ${edu.cgpa}</div>` : ''}
      </div>
    `,
      )
      .join('')}
  </div>

  <div class="section">
    <div class="section-title">Certifications</div>
    ${data.certifications.map(cert => `<div class="skills-list">• ${cert}</div>`).join('')}
  </div>
</body>
</html>
  `
}

// Download resume as HTML file
export const downloadResumeHTML = (data: ResumeData, filename = 'Improved-Resume') => {
  const html = generateResumeHTML(data)
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Download resume as text file
export const downloadResumeText = (data: ResumeData, filename = 'Improved-Resume') => {
  let text = `${data.fullName}\n`
  text += `${data.email} | ${data.phone} | ${data.location}\n\n`

  text += `PROFESSIONAL SUMMARY\n`
  text += `${data.summary}\n\n`

  text += `TECHNICAL SKILLS\n`
  text += data.skills.map(s => `• ${s}`).join('\n') + '\n\n'

  text += `EXPERIENCE\n`
  data.experience.forEach(exp => {
    text += `${exp.title}\n`
    text += `${exp.company} | ${exp.duration}\n`
    text += exp.responsibilities.map(r => `• ${r}`).join('\n') + '\n\n'
  })

  text += `PROJECTS\n`
  data.projects.forEach(proj => {
    text += `${proj.title}\n`
    text += `${proj.description}\n`
    text += `Technologies: ${proj.technologies.join(', ')}\n\n`
  })

  text += `EDUCATION\n`
  data.education.forEach(edu => {
    text += `${edu.degree} - ${edu.institution} (${edu.year})\n`
    if (edu.cgpa) text += `CGPA: ${edu.cgpa}\n`
  })

  text += `\nCERTIFICATIONS\n`
  text += data.certifications.map(cert => `• ${cert}`).join('\n')

  const blob = new Blob([text], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.txt`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
