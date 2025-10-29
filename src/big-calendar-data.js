// Generate events distributed throughout October 2025
export const generateEvents = (count = 1000) => {
  const events = []
  const eventTitles = [
    'Team Standup',
    'Client Meeting',
    'Project Review',
    'Code Review',
    'Sprint Planning',
    'Architecture Discussion',
    'UI/UX Workshop',
    'Database Migration',
    'Security Audit',
    'Performance Testing',
    'Product Demo',
    'Bug Triage',
    'Feature Kickoff',
    'Documentation Review',
    'API Design Meeting',
    'Deployment Planning',
    'Training Session',
    'Quarterly Review',
    'Team Lunch',
    'Vendor Meeting',
    'Infrastructure Planning',
    'Mobile App Testing',
    'Cloud Migration',
    'Analytics Review',
    'Customer Feedback',
    'Prototype Demo',
    'Quality Assurance',
    'Hackathon Planning',
    'Tech Debt Discussion',
    'Market Research',
    'DevOps Workshop',
    'Compliance Review',
    'Innovation Session',
    'Budget Planning',
    'Strategy Workshop',
    'User Research',
    'Integration Testing',
    'Scalability Review',
    'Data Science Meeting',
    'ML Workshop',
    'AI Strategy Session',
    'Blockchain Discussion',
    'IoT Planning',
    'Cybersecurity Training',
    'GDPR Compliance',
    'Accessibility Audit',
    'Internationalization',
    'Localization Review',
    'SEO Strategy',
    'Social Media Planning',
  ]

  const colors = [
    '#3788d8',
    '#f39c12',
    '#e74c3c',
    '#9b59b6',
    '#27ae60',
    '#34495e',
    '#e67e22',
    '#95a5a6',
  ]

  for (let i = 0; i < count; i++) {
    // Random day in October 2025 (1-31)
    const day = Math.floor(Math.random() * 31) + 1

    // Random start hour (8-17 for business hours)
    const startHour = Math.floor(Math.random() * 10) + 8
    const startMinute = Math.random() < 0.5 ? 0 : 30 // Either :00 or :30

    // Random duration (30 minutes to 3 hours)
    const duration = [0.5, 1, 1.5, 2, 2.5, 3][Math.floor(Math.random() * 6)]
    const endHour = Math.floor(startHour + duration)
    const endMinute = startMinute + (duration % 1) * 60

    const startDate = new Date(2025, 9, day, startHour, startMinute)
    const endDate = new Date(2025, 9, day, endHour, endMinute)

    events.push({
      title: eventTitles[Math.floor(Math.random() * eventTitles.length)],
      allDay: false,
      start: startDate,
      end: endDate,
      color: colors[Math.floor(Math.random() * colors.length)],
    })
  }

  return events
}
