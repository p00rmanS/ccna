import type { Flashcard, Lab, Lesson, Question } from '../../types';

const ID = 'exam-readiness';

export const lesson: Lesson = {
  id: ID,
  moduleId: '9.1',
  domain: 'D1',
  title: 'Exam Readiness: Seven-Day Review, Time Management and Exam Day',
  description: 'Plan the last week, manage the 120-minute exam, use practice results to fix weak topics and prepare for exam day.',
  whyMatters:
    'Maraming handa sa kaalaman ang bumabagsak dahil sa oras, pagod at kaba. Ang lesson na ito ay tungkol sa paraan: paano gamitin ang huling linggo, paano hatiin ang oras, at paano gawing puntos ang kahinaan.',
  objectives: [
    'Build a seven-day review plan weighted by domain',
    'Use practice exams and weak-topic reviews effectively',
    'Manage 120 minutes across question types',
    'Apply an elimination strategy for multiple-choice questions',
    'Prepare for exam day logistics',
  ],
  estimatedMinutes: 30,
  difficulty: 'exam',
  keywords: ['exam day', 'study plan', 'time management', 'practice exam', 'weak topics', 'review', 'performance-based', 'drag and drop', '200-301', 'v1.1', 'v2.0'],
  examObjectives: ['1.1'],
  sections: [
    {
      type: 'explain',
      simple: [
        'The CCNA 200-301 v2.0 exam lasts 120 minutes and includes multiple choice, drag-and-drop and performance-based questions. Domain weights tell you where to spend your revision time.',
        'Use the last week to take timed practice exams, fix weak topics and rest before the day.',
      ],
      taglish: [
        'Ang CCNA 200-301 v2.0 ay **120 minuto** na may **multiple choice, drag-and-drop at performance-based** na tanong. Ang **weights** ang gabay: **Network Infrastructure and Connectivity 25%**, **Switching and Network Access 25%**, **IP Routing 20%**, **Network Services and Security 20%**, **AI, Network Operations and Management 10%**.',
        'Sa huling linggo: **timed practice exam**, **ayusin ang weak topics**, at **magpahinga** bago ang araw.',
        '**Tandaan ang petsa**: ayon sa Cisco, ang unang araw ng v2.0 ay **3 Pebrero 2027**. I-verify sa opisyal na site bago mag-book.',
      ],
      technical: [
        'Cisco publishes section weights for v2.0: Network Infrastructure and Connectivity 25%, Switching and Network Access 25%, IP Routing 20%, Network Services and Security 20%, AI, Network Operations and Management 10%. Cisco does not publish a fixed question count or passing score, so plan around time, not a target number of questions.',
        'The question types include multiple choice, drag-and-drop and performance-based tasks. Read Cisco’s exam tutorial in advance for the exact interface rules, including whether you can return to earlier questions. Verify the current version and booking rules on Cisco’s official pages.',
      ],
    },
    {
      type: 'analogy',
      title: 'Atleta bago ang laban',
      body: [
        'An athlete does not learn new moves the night before the match. They rehearse what they know, sharpen weak spots and rest.',
      ],
      taglish: [
        'Ang **atleta** ay hindi nag-aaral ng bagong galaw sa gabi bago ang laban. **Inuulit** ang alam, **pinapatalas** ang mahina, at **natutulog**.',
      ],
    },
    {
      type: 'hook',
      title: 'TWR',
      trick: '**TWR = Timed exam → Weak topics → Rest. Eliminate muna ang mali; huwag mag-aksaya ng oras sa isang tanong.**',
      taglish: [
        '**T**imed practice exam para masanay sa oras.',
        '**W**eak topics: aralin ang pinakamababang domain at lesson.',
        '**R**est: matulog; hindi nagre-record ang pagod na utak.',
        'Sa tanong: basahin, **alisin ang halatang mali**, piliin, magpatuloy.',
      ],
      test: {
        question: 'Aling mga section ang may pinakamalaking timbang sa v2.0?',
        answer: 'Network Infrastructure and Connectivity, at Switching and Network Access: tig-25%.',
      },
    },
    {
      type: 'deepdive',
      title: 'Pitong araw na plano',
      paragraphs: [
        '**D-7 hanggang D-3**: isang domain (o dalawang maliit) bawat araw. Sa bawat isa: basahin ang “Tandaan sa exam” cards, gawin ang flashcards at quiz, at isang lab.',
        '**D-2**: buong **timed practice exam** sa app. Tingnan ang breakdown ayon sa domain at balikan ang pinakamababa. Ulitin ang mga maling sagot.',
        '**D-1**: magaan na review lang (flashcards, subnetting drills), ihanda ang ID at gamit, matulog nang maaga. Huwag magsimula ng bagong topic.',
        'Araw-araw: 10 minutong subnetting drill para manatiling mabilis.',
      ],
      steps: [
        'Kunin ang baseline: isang practice exam.',
        'Ayusin ang mga domain mula sa pinakamahina at pinakamabigat.',
        'Isang domain bawat araw na may lab.',
        'Timed exam sa D-2 at weak-topic review.',
        'D-1: magaan at tulog.',
      ],
      tricks: [
        'Gamitin ang weak-topic mode ng Practice exams para hindi mahulaan kung ano ang aaralin.',
        'Isulat sa isang pahina ang mga numero: AD, ports, STP costs, OSPF timers, syslog levels.',
      ],
    },
    {
      type: 'deepdive',
      title: 'Pamamahala ng oras at pagsagot',
      paragraphs: [
        'Bago magsimula, tingnan kung ilang tanong at oras ang ipinapakita ng exam, at kuwentahin ang halos average na oras bawat tanong. Ang **performance-based** na tanong ay mas matagal, kaya iwanan ito ng sapat na oras.',
        'Para sa multiple choice: basahin ang tanong hanggang dulo (lalo na kung “NOT” o “choose two”), alisin ang mali, at pumili. Kung hindi sigurado, pumili ng pinakamahusay at magpatuloy; huwag mag-iwan ng blangko.',
        'Para sa simulation: basahin muna ang lahat ng requirement, i-configure paunti-unti, **i-verify at i-save** bago umalis sa gawain.',
      ],
      tricks: [
        'Subnetting: isulat ang magic numbers sa whiteboard o scratch sheet bago magsimula kung pinapayagan.',
        'Sa “choose two”, tiyaking dalawa ang pinili mo.',
      ],
    },
    {
      type: 'remember',
      title: 'Numero na dapat isulat sa isang pahina',
      items: [
        '**AD: Connected 0, Static 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120.**',
        '**Ports: FTP 20/21, SSH 22, Telnet 23, DNS 53, DHCP 67/68, TFTP 69, HTTP 80, NTP 123, SNMP 161/162, HTTPS 443, syslog 514.**',
        '**STP cost: 10M 100, 100M 19, 1G 4, 10G 2. OSPF hello/dead 10/40.**',
        '**Subnet block sizes /25–/30: 128, 64, 32, 16, 8, 4.**',
        '**Syslog 0–7: Emergency, Alert, Critical, Error, Warning, Notification, Informational, Debugging.**',
      ],
    },
    { type: 'diagram', id: 'study-plan', caption: 'Pitong araw bago ang exam.' },
    {
      type: 'terms',
      items: [
        { term: 'Domain weight', definition: 'The percentage of the exam assigned to a domain.' },
        { term: 'Performance-based question', definition: 'A task in which you configure or analyse a simulated network.' },
        { term: 'Drag-and-drop', definition: 'A question where items are matched or ordered.' },
        { term: 'Weak-topic review', definition: 'Study focused on the lessons with the lowest practice accuracy.' },
        { term: 'Elimination', definition: 'Removing clearly wrong choices before answering.' },
        { term: 'Baseline', definition: 'Your first practice score, used to measure progress.' },
        { term: 'Exam version', definition: 'The blueprint in force on your exam date, such as v1.1 or v2.0.' },
      ],
    },
    {
      type: 'flow',
      title: 'Sa araw ng exam',
      steps: [
        'Matulog nang sapat; kumain ng magaan.',
        'Dalhin ang kinakailangang ID at dumating nang maaga (o ayusin ang online setup).',
        'Basahin ang mga tagubilin ng exam.',
        'Bantayan ang oras; huwag manatili sa isang tanong.',
        'Basahin nang buo ang bawat tanong; sagutin lahat.',
      ],
    },
    { type: 'callout', kind: 'trap', text: 'Huwag umasa na mababalikan mo ang tanong. Tingnan sa **exam tutorial ng Cisco** ang patakaran bago ang araw.' },
    { type: 'callout', kind: 'relax', text: 'Normal ang kaba. Huminga nang malalim, basahin ang tanong, at magtiwala sa paghahanda mo.' },
    { type: 'callout', kind: 'trap', text: 'Huwag gumamit ng “dumps” o ninakaw na tanong: labag ito sa patakaran ng Cisco at hindi ka nito tinuturuan.' },
    {
      type: 'list',
      variant: 'mistakes',
      title: 'Karaniwang pagkakamali',
      items: [
        'Studying new topics the night before.',
        'Spending too long on one question.',
        'Ignoring weak domains because they feel hard.',
        'Skipping hands-on practice.',
        'Not checking which exam version applies to your date.',
      ],
    },
    {
      type: 'troubleshoot',
      title: 'Troubleshooting: Mataas sa quiz, mababa sa timed exam',
      scenario: 'You score 85% on lesson quizzes but 62% on a timed practice exam.',
      evidence: `Lesson quizzes: 85%
Timed exam: 62%
Unanswered at time-up: 9`,
      question: 'Ano ang problema at paano aayusin?',
      answer: 'The knowledge is there but pacing is not: several questions were left unanswered when time ran out.',
      fix: 'Practise timed sets regularly, move on from hard questions sooner, drill subnetting for speed and review the domain breakdown after each exam.',
    },
    {
      type: 'challenge',
      title: 'Mini challenge',
      prompt: 'Kunin ang isang timed practice exam sa app, isulat ang tatlong pinakamahinang domain at gumawa ng plano para sa susunod na tatlong araw.',
      answer: 'Your answer will vary. A good plan lists the weakest domains, the lessons and labs for each, a flashcard session and a short retake of the practice exam on the third day.',
    },
    {
      type: 'list',
      variant: 'tips',
      title: 'Exam tips',
      items: [
        'Weight revision by domain percentage and by your weak areas.',
        'Practise under time limits.',
        'Read every word, especially NOT and choose two.',
        'Sleep the night before.',
        'Verify the exam version and rules on Cisco’s official site.',
      ],
    },
    {
      type: 'summary',
      points: [
        'Seven days: domains, timed exam, rest.',
        'Pace yourself across 120 minutes.',
        'Fix weak topics with data from practice.',
        'Check the exam version for your date.',
        'Kaya mo iyan!',
      ],
    },
  ],
};

export const questions: Question[] = [
  {
    id: `${ID}-q1`, lessonIds: [ID], domain: 'D3', objective: '3.2', difficulty: 'medium', type: 'single',
    prompt: 'A router has routes 10.0.0.0/8 (static) and 10.2.0.0/16 (OSPF). Which route forwards a packet to 10.2.3.4?',
    choices: ['The static /8 because of the lower AD', 'The OSPF /16 because it is the longer prefix', 'Both', 'Neither'], correct: [1],
    explanation: 'Longest prefix match is applied before administrative distance.',
    wrong: { 0: 'AD only compares identical prefixes.', 2: 'Different prefixes are not load balanced.', 3: 'Both match; the longer wins.' },
  },
  {
    id: `${ID}-q2`, lessonIds: [ID], domain: 'D1', objective: '1.6', difficulty: 'medium', type: 'single',
    prompt: 'How many usable hosts does a /28 subnet provide?',
    choices: ['14', '16', '30', '6'], correct: [0],
    explanation: '2^4 − 2 = 14.',
    wrong: { 1: '16 includes the network and broadcast.', 2: 'That is a /27.', 3: 'That is a /29.' },
  },
  {
    id: `${ID}-q3`, lessonIds: [ID], domain: 'D2', objective: '2.5', difficulty: 'medium', type: 'single',
    prompt: 'Which command protects an access port by disabling it if a BPDU is received?',
    choices: ['spanning-tree bpduguard enable', 'spanning-tree guard root', 'spanning-tree portfast', 'switchport port-security'], correct: [0],
    explanation: 'BPDU Guard err-disables a port that receives a BPDU.',
    wrong: { 1: 'Root Guard blocks superior BPDUs.', 2: 'PortFast only speeds forwarding.', 3: 'Port security limits MAC addresses.' },
  },
  {
    id: `${ID}-q4`, lessonIds: [ID], domain: 'D4', objective: '4.5', difficulty: 'easy', type: 'single',
    prompt: 'What is the syslog severity of “Warnings”?',
    choices: ['3', '4', '5', '6'], correct: [1],
    explanation: 'Severity 4 is Warnings.',
    wrong: { 0: '3 is Errors.', 2: '5 is Notifications.', 3: '6 is Informational.' },
  },
  {
    id: `${ID}-q5`, lessonIds: [ID], domain: 'D5', objective: '5.9', difficulty: 'easy', type: 'true-false',
    prompt: 'True or false: WPA2 uses AES-CCMP.',
    choices: ['True', 'False'], correct: [0],
    explanation: 'WPA2 uses AES with CCMP.',
  },
  {
    id: `${ID}-q6`, lessonIds: [ID], domain: 'D6', objective: '6.5', difficulty: 'medium', type: 'multiple',
    prompt: 'Which TWO HTTP methods are typically used to modify an existing resource in REST?',
    choices: ['PUT', 'PATCH', 'GET', 'HEAD'], correct: [0, 1],
    explanation: 'PUT replaces and PATCH partially updates a resource.',
  },
];

export const flashcards: Flashcard[] = [
  { id: `${ID}-hook`, lessonId: ID, domain: 'D1', category: 'concept', front: 'Pro tip: TWR?', back: 'Timed exam → Weak topics → Rest. Eliminate muna ang mali.' },
  { id: `${ID}-f1`, lessonId: ID, domain: 'D1', category: 'concept', front: 'v2.0 section weights?', back: 'Infrastructure 25, Switching 25, Routing 20, Services/Security 20, AI/Operations 10.' },
  { id: `${ID}-f2`, lessonId: ID, domain: 'D1', category: 'concept', front: 'How long is the CCNA 200-301 exam?', back: '120 minutes.' },
  { id: `${ID}-f3`, lessonId: ID, domain: 'D1', category: 'concept', front: 'Question types?', back: 'Multiple choice, drag-and-drop and performance-based.' },
  { id: `${ID}-f4`, lessonId: ID, domain: 'D1', category: 'concept', front: 'What to do the day before?', back: 'Light review and sleep; no new topics.' },
  { id: `${ID}-f5`, lessonId: ID, domain: 'D1', category: 'concept', front: 'First date to test v2.0 (per Cisco)?', back: '3 February 2027; verify on the official site.' },
  { id: `${ID}-f6`, lessonId: ID, domain: 'D1', category: 'concept', front: 'Technique for unsure multiple choice?', back: 'Eliminate wrong choices, pick the best and move on.' },
];

export const lab: Lab = {
  id: `${ID}-lab`,
  lessonId: ID,
  title: 'Mock exam day',
  tool: 'Your computer',
  minutes: 150,
  objective: 'Simulate exam conditions with a timed practice exam, review the results and plan the next steps.',
  steps: [
    'Prepare a quiet space, water and scratch paper; silence your phone.',
    'Take a timed practice exam in the app without notes.',
    'Record the score and the domain breakdown.',
    'Review every wrong answer and note why it was wrong.',
    'Pick the three weakest lessons and redo their labs.',
    'Retake the weak-topic exam and compare.',
  ],
  checklist: [
    'Full timed exam completed',
    'Domain breakdown recorded',
    'Wrong answers reviewed',
    'Weak labs redone',
  ],
  hints: [
    'Use the weak-topic exam after your first mock.',
    'Write your numbers sheet from memory first.',
  ],
  solution: [
    'A good result shows consistent scores across domains, no unanswered questions and faster subnetting.',
    'Weak domains are fixed with lessons plus labs, not only reading.',
    'Retake until improvement is stable.',
  ],
  breakIt: 'Take a mock while distracted and compare the score to see why the environment matters.',
};
