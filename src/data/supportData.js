export const checkInOptions = [
  {
    id: 'deadline',
    title: 'Deadlines are piling up',
    description: 'I feel overwhelmed by essays and weekly submissions.',
  },
  {
    id: 'language',
    title: 'Academic English feels hard',
    description: 'I understand ideas but struggle to express them clearly.',
  },
  {
    id: 'ask_help',
    title: "I don't know who to ask for help",
    description: 'I feel stuck and unsure where to start.',
  },
  {
    id: 'exam',
    title: 'Exam pressure is rising',
    description: 'I am anxious and my revision plan is not working.',
  },
  {
    id: 'balance',
    title: 'Study and life feel out of balance',
    description: 'I cannot recover and my stress is constant.',
  },
]

export const stressLevels = [
  { id: 'low', title: 'Low', description: 'I can cope, but I need guidance.' },
  { id: 'medium', title: 'Medium', description: 'I am struggling and need a clearer plan.' },
  { id: 'high', title: 'High', description: 'I feel intense pressure and need urgent support.' },
  { id: 'overwhelmed', title: 'Overwhelmed', description: 'I feel stuck and cannot decide what to do first.' },
]

export const unknownNeedQuestions = [
  {
    id: 'q1',
    title: 'What feels most difficult right now?',
    options: [
      { label: 'Understanding coursework tasks', mapsTo: 'deadline' },
      { label: 'Writing in academic English', mapsTo: 'language' },
      { label: 'Starting contact with support staff', mapsTo: 'ask_help' },
    ],
  },
  {
    id: 'q2',
    title: 'What would help most this week?',
    options: [
      { label: 'A practical weekly study plan', mapsTo: 'deadline' },
      { label: 'Language and writing feedback', mapsTo: 'language' },
      { label: 'A simple way to ask for support', mapsTo: 'ask_help' },
    ],
  },
  {
    id: 'q3',
    title: 'What is blocking your first step?',
    options: [
      { label: 'I am not sure where to begin', mapsTo: 'ask_help' },
      { label: 'I have too many deadlines', mapsTo: 'deadline' },
      { label: 'I worry my English is not good enough', mapsTo: 'language' },
    ],
  },
]

export function resolveUnknownNeed(answers) {
  const score = {}
  answers.forEach((value) => {
    score[value] = (score[value] || 0) + 1
  })
  const [best] = Object.entries(score).sort((a, b) => b[1] - a[1])
  return best ? best[0] : 'ask_help'
}

export const recommendationsByOption = {
  ask_help: {
    summary: 'You need a clear first contact and simple words to start the conversation.',
    simpleSummary: 'You need one person to contact first and a message you can send now.',
    cards: [
      {
        id: 'tutor',
        title: 'Contact your tutor or adviser',
        description: 'Best first step for personal academic guidance and realistic planning.',
        simpleDescription: 'Send your tutor a short message and ask for one clear next step.',
        route: '/template',
        cta: 'Use message template',
      },
      {
        id: 'wellbeing',
        title: 'Student wellbeing drop-in',
        description: 'Talk about stress and emotional load with no judgement.',
        simpleDescription: 'Talk to wellbeing staff if stress is too high to study.',
        route: '/resources',
        cta: 'View support resources',
      },
      {
        id: 'peer',
        title: 'Peer study support',
        description: 'Find students who faced similar challenges and solved them.',
        simpleDescription: 'Get practical tips from students who solved similar problems.',
        route: '/resources',
        cta: 'Explore peer options',
      },
    ],
  },
  deadline: {
    summary: 'You need rapid workload triage and an action plan for this week.',
    simpleSummary: 'You need to choose what to do first this week.',
    cards: [
      {
        id: 'planner',
        title: 'Meet your course tutor',
        description: 'Get priority advice on which deadline to handle first.',
        simpleDescription: 'Ask your tutor which task should be done first.',
        route: '/template',
        cta: 'Use message template',
      },
      {
        id: 'writing',
        title: 'Writing support workshop',
        description: 'Improve drafting speed and structure under time pressure.',
        simpleDescription: 'Get quick help for essay structure and writing speed.',
        route: '/resources',
        cta: 'View workshop list',
      },
    ],
  },
  language: {
    summary: 'You need language support focused on academic expression.',
    simpleSummary: 'You need help to express your ideas in clear academic English.',
    cards: [
      {
        id: 'writinglab',
        title: 'Academic writing support',
        description: 'Receive practical feedback on clarity and structure.',
        simpleDescription: 'Get feedback to make your writing clearer.',
        route: '/resources',
        cta: 'Browse writing support',
      },
      {
        id: 'tutor-language',
        title: 'Message your tutor for guidance',
        description: 'Explain your language difficulty and ask for study advice.',
        simpleDescription: 'Tell your tutor you need language support and ask what to focus on.',
        route: '/template',
        cta: 'Use message template',
      },
    ],
  },
  exam: {
    summary: 'You need a realistic revision structure and emotional regulation support.',
    simpleSummary: 'You need a simple revision plan and stress support.',
    cards: [
      {
        id: 'advisor',
        title: 'Talk to academic adviser',
        description: 'Get a practical revision schedule and exam priorities.',
        simpleDescription: 'Ask for a short revision plan for this week.',
        route: '/template',
        cta: 'Use message template',
      },
      {
        id: 'wellbeing-exam',
        title: 'Exam stress support session',
        description: 'Short strategies for anxiety and concentration recovery.',
        simpleDescription: 'Learn simple ways to calm exam anxiety.',
        route: '/resources',
        cta: 'Find wellbeing support',
      },
    ],
  },
  balance: {
    summary: 'You need support that protects both performance and wellbeing.',
    simpleSummary: 'You need a plan that supports study and rest together.',
    cards: [
      {
        id: 'wellbeing-balance',
        title: 'Wellbeing consultation',
        description: 'Discuss stress, sleep, and recovery plan.',
        simpleDescription: 'Get support for stress, sleep, and recovery.',
        route: '/resources',
        cta: 'Book support options',
      },
      {
        id: 'tutor-balance',
        title: 'Inform your tutor early',
        description: 'Set expectations and request manageable next steps.',
        simpleDescription: 'Tell your tutor early and ask for a manageable plan.',
        route: '/template',
        cta: 'Use message template',
      },
    ],
  },
}

export function getRecommendation(optionId, stressLevel, simpleEnglish, calmMode) {
  const base = recommendationsByOption[optionId] || recommendationsByOption.ask_help
  const summary = simpleEnglish ? base.simpleSummary : base.summary

  let cards = base.cards.map((card) => ({
    ...card,
    description: simpleEnglish ? card.simpleDescription || card.description : card.description,
  }))

  if (stressLevel === 'high' || stressLevel === 'overwhelmed' || calmMode) {
    cards = [cards[0]]
  }

  return { summary, cards }
}

export function getTenMinuteActions(optionId, stressLevel) {
  const stressAction =
    stressLevel === 'overwhelmed'
      ? 'Take 90 seconds of slow breathing, then complete just one tiny task.'
      : 'Set a 10-minute timer and work on one specific task only.'

  const baseActions = {
    ask_help: [
      'Copy the template and replace [Your Name].',
      'Send the message to your tutor or adviser.',
      'Write one question you want answered this week.',
    ],
    deadline: [
      'List all deadlines due in the next 7 days.',
      'Mark one task as the top priority today.',
      'Work on that task for 10 focused minutes.',
    ],
    language: [
      'Draft 3 sentences explaining your current issue.',
      'Underline words you are unsure about.',
      'Ask for feedback on those lines using the template.',
    ],
    exam: [
      'Choose one topic to revise now.',
      'Do 10 minutes of active recall questions.',
      'Write one gap to ask your tutor about.',
    ],
    balance: [
      'Pick one study task and one short break block.',
      'Do the study task for 10 minutes only.',
      'Set a recovery action: water, stretch, or short walk.',
    ],
  }

  return [stressAction, ...(baseActions[optionId] || baseActions.ask_help)].slice(0, 3)
}

export const resources = [
  {
    group: 'Academic Support',
    items: ['Tutor Office Hours', 'Academic Adviser', 'Study Skills Sessions'],
  },
  {
    group: 'Writing Support',
    items: ['Writing Centre Feedback', 'Academic English Workshop', 'Proofreading Guidance'],
  },
  {
    group: 'Wellbeing Support',
    items: ['Counselling Service', 'Wellbeing Drop-in', 'Stress Management Session'],
  },
]
