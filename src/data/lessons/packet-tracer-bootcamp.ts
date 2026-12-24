import type { Flashcard, Lab, Lesson, Question } from '../../types';

const ID = 'packet-tracer-bootcamp';

export const lesson: Lesson = {
  id: ID,
  moduleId: '0.2',
  domain: 'D1',
  title: 'Packet Tracer Bootcamp: Your First Lab Environment',
  description: 'Get productive in Cisco Packet Tracer: place devices, cable them, use the CLI and desktop tools, watch packets in simulation mode and save your work.',
  whyMatters:
    'Hindi ka papasa sa pagbabasa lang. Ang CCNA ay may performance-based na tanong kaya kailangan ng kamay sa keyboard. Ang Packet Tracer ang pinakamadaling libreng paraan para magsanay, at lahat ng lab sa app na ito ay kayang gawin doon o sa katulad na simulator.',
  objectives: [
    'Place devices and connect them with the correct cable type',
    'Configure a PC address from the Desktop tab and a router or switch from the CLI tab',
    'Test with ping and read the result',
    'Use simulation mode to watch ARP and ICMP',
    'Save your lab file and keep a lab notebook',
  ],
  estimatedMinutes: 30,
  difficulty: 'beginner',
  keywords: ['Packet Tracer', 'lab', 'simulator', 'cable', 'straight-through', 'crossover', 'console cable', 'simulation mode', 'PDU', 'CLI tab', 'Desktop tab'],
  examObjectives: ['1.6', '1.10'],
  sections: [
    {
      type: 'explain',
      simple: [
        'Cisco Packet Tracer is a network simulator. You drag devices onto a workspace, connect them with cables, configure them, and test as if they were real.',
        'It is available free through Cisco Networking Academy; you sign up yourself and download it from there.',
      ],
      taglish: [
        'Ang **Cisco Packet Tracer** ay **network simulator**: hihila ka ng mga device sa workspace, pagkakabitin ng cable, iko-configure at susubukan na parang totoo.',
        'Libre ito sa **Cisco Networking Academy**; ikaw mismo ang gagawa ng account at magda-download mula roon (huwag mag-download mula sa hindi kilalang site).',
        'Ang layunin ng bootcamp: masanay sa **apat na kilos** — **ilagay, ikabit, i-configure, subukan** — para ang mga susunod na lab ay tungkol na sa networking at hindi sa tool.',
      ],
      technical: [
        'Packet Tracer provides a logical workspace, a device palette (routers, switches, end devices, connections), per-device Physical, Config, CLI and Desktop tabs, and a simulation mode that steps through individual protocol data units (PDUs).',
        'Cable choice follows the real rules: straight-through between unlike devices (PC to switch, router to switch), crossover between like devices (switch to switch, PC to PC), a console cable from a PC to a device console port for out-of-band CLI, and serial cables for WAN serial interfaces. Auto-MDIX on modern equipment hides some of this, but the exam still expects you to know it.',
        'Router interfaces start shut down; enable them with no shutdown. Switch ports are up by default and may take a short time to go green while spanning tree converges.',
      ],
    },
    {
      type: 'analogy',
      title: 'Flight simulator',
      body: [
        'A pilot practises in a flight simulator where mistakes cost nothing. Packet Tracer is the same for a network engineer: break it, fix it, repeat.',
      ],
      taglish: [
        'Ang piloto ay nagsasanay sa **flight simulator** kung saan walang nasasaktan kapag nagkamali. Ganoon din ang Packet Tracer: **sirain, ayusin, ulitin** — doon mo matututunan ang tunay na troubleshooting.',
      ],
    },
    {
      type: 'hook',
      title: 'I-I-I-S',
      trick: '**Ilagay → Ikabit → I-configure → Subukan (at i-SAVE). Magkaiba = straight; magkatulad = crossover; console = para sa CLI.**',
      taglish: [
        '**Ilagay** ang device sa workspace.',
        '**Ikabit**: PC–switch = straight-through; switch–switch = crossover; PC–console port = console cable.',
        '**I-configure**: Desktop tab para sa PC, CLI tab para sa router/switch.',
        '**Subukan** sa ping; **i-save** ang .pkt file bago isara.',
      ],
      test: {
        question: 'Anong cable ang gagamitin sa pagitan ng dalawang switch, at saan sa PC ko ilalagay ang IP address?',
        answer: 'Crossover (kahit madalas gumana ang auto-MDIX); IP sa Desktop tab → IP Configuration.',
      },
    },
    {
      type: 'deepdive',
      title: 'Unang lab: dalawang PC at isang switch',
      paragraphs: [
        'Gumawa ng dalawang PC at isang 2960 switch. Ikabit ang bawat PC sa switch gamit ang **copper straight-through** (PC FastEthernet0 → switch FastEthernet0/1 at 0/2). Hintaying maging berde ang mga ilaw (habang nag-i-STP ang switch, kulay-kahel muna).',
        'Sa PC0: Desktop → IP Configuration → IP 192.168.1.10, mask 255.255.255.0. Sa PC1: 192.168.1.11. Buksan ang Command Prompt sa PC0 at `ping 192.168.1.11`. Ang unang ping ay maaaring may isang “Request timed out” dahil sa **ARP** — normal iyon.',
        'Sa switch: i-click → CLI tab → `enable` → `show mac address-table`. Makikita ang MAC ng dalawang PC at ang port nila — ito ang switch learning na nabasa mo na.',
      ],
      steps: [
        'Hilahin ang 2 PC at 1 switch sa workspace.',
        'Ikabit gamit ang copper straight-through.',
        'Itakda ang IP sa bawat PC (parehong subnet).',
        'Ping mula PC0 papunta PC1.',
        'show mac address-table sa switch.',
        'File → Save As: unang-lab.pkt.',
      ],
      tricks: [
        'Kulang ang port? Palitan ang cable at port; ang ilaw na pula ay down.',
        'Gamitin ang `?` sa CLI para makita ang mga available na command.',
      ],
    },
    {
      type: 'deepdive',
      title: 'Simulation mode at lab notebook',
      paragraphs: [
        'I-click ang **Simulation** mode at i-filter ang mga protocol sa **ARP** at **ICMP**. Magpadala ng ping at pindutin ang **Capture/Forward** para makita ang bawat hakbang: ARP request (broadcast), ARP reply, tapos ICMP echo. Buksan ang isang packet para tingnan ang mga OSI layer.',
        'Gumawa ng **lab notebook**: bawat lab ay may (1) layunin, (2) addressing table, (3) mga command na ginamit, (4) resulta ng verification, (5) pagkakamali at ayos. Ang notebook mo ang magiging pinakamabisang review bago ang exam.',
        'Kapag gumana na ang lab, sadyang **sirain** ito (patayin ang port, maling IP, maling VLAN) at ayusin gamit ang show commands.',
      ],
      tricks: [
        'I-save ang bawat bersyon (lab1-working.pkt, lab1-broken.pkt).',
        'Sanayin ang mga shortcut ng CLI: Tab (kumpletuhin), Ctrl+Z (bumalik sa privileged), arrow up (nakaraang command).',
      ],
    },
    {
      type: 'remember',
      title: 'Lab habits na dala sa exam',
      items: [
        '**Magkaiba = straight-through; magkatulad = crossover; CLI sa console = console cable.**',
        '**Router interfaces: no shutdown.** **Ang unang ping ay maaaring may isang timeout dahil sa ARP.**',
        '**Tab, ?, at Ctrl+Z** — nagpapabilis ng CLI.',
        '**copy running-config startup-config** sa device at **Save** sa .pkt file.**',
        '**Show muna bago manghula.**',
      ],
    },
    { type: 'diagram', id: 'network-overview', caption: 'Ang pinakamaliit na lab: mga endpoint na pinagdurugtong ng switch.' },
    {
      type: 'terms',
      items: [
        { term: 'Workspace', definition: 'The area where devices and cables are placed.' },
        { term: 'CLI tab', definition: 'The command line of a router or switch.' },
        { term: 'Desktop tab', definition: 'The simulated applications of a PC, including IP configuration and command prompt.' },
        { term: 'Simulation mode', definition: 'A mode that shows packets step by step.' },
        { term: 'PDU', definition: 'Protocol data unit: the packet or frame being simulated.' },
        { term: 'Straight-through cable', definition: 'Cable for unlike devices such as PC to switch.' },
        { term: 'Crossover cable', definition: 'Cable for like devices such as switch to switch.' },
      ],
    },
    {
      type: 'flow',
      title: 'Bawat lab',
      steps: [
        'Basahin ang layunin at gumawa ng addressing table.',
        'Ilagay at ikabit ang mga device.',
        'I-configure nang paunti-unti at i-verify bawat bahagi.',
        'Sadyang sirain at ayusin.',
        'I-save at isulat sa lab notebook.',
      ],
    },
    {
      type: 'cli',
      title: 'Unang mga command sa switch',
      transcript: `Switch> enable
Switch# show mac address-table
Vlan    Mac Address       Type        Ports
1       0001.42a1.1111    DYNAMIC     Fa0/1
1       0001.42a1.2222    DYNAMIC     Fa0/2
Switch# show ip interface brief
FastEthernet0/1   unassigned   YES manual up   up`,
      copyable: 'enable\nshow mac address-table\nshow ip interface brief',
      explain: [
        { line: 'enable', why: 'Moves from user EXEC to privileged EXEC so that show commands work fully.' },
        { line: 'show mac address-table', why: 'Shows which MAC address was learned on which port.' },
        { line: 'show ip interface brief', why: 'Quickly shows the state of every interface.' },
      ],
      note: 'The MAC addresses shown are examples; yours will differ.',
    },
    { type: 'callout', kind: 'trap', text: 'Ang **unang ping** na may isang timeout ay **hindi sira**: nag-a-ARP pa ang PC. Ulitin ang ping.' },
    { type: 'callout', kind: 'tip', text: 'Mag-download lang ng Packet Tracer mula sa opisyal na Cisco Networking Academy.' },
    {
      type: 'list',
      variant: 'mistakes',
      title: 'Karaniwang pagkakamali',
      items: [
        'Giving the two PCs addresses in different subnets without a router.',
        'Forgetting no shutdown on a router interface.',
        'Closing Packet Tracer without saving the file.',
        'Copying configurations without verifying each part.',
        'Practising only what already works instead of breaking and fixing.',
      ],
    },
    {
      type: 'troubleshoot',
      title: 'Troubleshooting: Hindi nag-pi-ping ang dalawang PC',
      scenario: 'Two PCs on the same switch cannot ping each other. Both link lights are green.',
      evidence: `PC0: 192.168.1.10 / 255.255.255.0
PC1: 192.168.2.11 / 255.255.255.0`,
      question: 'Bakit hindi nag-pi-ping?',
      answer: 'The PCs are in different subnets (192.168.1.0/24 and 192.168.2.0/24) and there is no router, so they cannot communicate.',
      fix: 'Give PC1 an address in 192.168.1.0/24 (for example 192.168.1.11) and ping again.',
    },
    {
      type: 'challenge',
      title: 'Mini challenge',
      prompt: 'Magdagdag ng router at pangalawang switch para pag-ugnayin ang 192.168.1.0/24 at 192.168.2.0/24. Anong dalawang bagay ang dapat sa bawat PC?',
      answer: 'Each PC needs a correct IP address and mask for its subnet, plus a default gateway equal to the router interface address in that subnet. The router interfaces need addresses and no shutdown.',
    },
    {
      type: 'list',
      variant: 'tips',
      title: 'Exam tips',
      items: [
        'Practise every lesson’s lab, not only reading it.',
        'Know the cable types even though auto-MDIX exists.',
        'Verify with show commands after each change.',
        'Keep a lab notebook.',
        'Time yourself on repeat labs.',
      ],
    },
    {
      type: 'summary',
      points: [
        'Place, cable, configure, test and save.',
        'Use the Desktop and CLI tabs.',
        'Simulation mode shows ARP and ICMP.',
        'Break and fix to learn.',
        'Susunod: ang mga lab ng bawat lesson at ang capstone.',
      ],
    },
  ],
};

export const questions: Question[] = [
  {
    id: `${ID}-q1`, lessonIds: [ID], domain: 'D1', objective: '1.6', difficulty: 'easy', type: 'single',
    prompt: 'Which cable normally connects a PC to a switch?',
    choices: ['Crossover', 'Straight-through', 'Console', 'Serial'], correct: [1],
    explanation: 'Unlike devices use a straight-through cable.',
    wrong: { 0: 'Crossover is for like devices.', 2: 'Console is for out-of-band CLI.', 3: 'Serial is for WAN serial links.' },
  },
  {
    id: `${ID}-q2`, lessonIds: [ID], domain: 'D1', objective: '1.10', difficulty: 'medium', type: 'single',
    prompt: 'Two PCs on one switch have 192.168.1.10/24 and 192.168.2.11/24. Why does the ping fail?',
    choices: ['The switch is Layer 3 only', 'They are in different subnets with no router', 'The cable must be serial', 'ARP is disabled'], correct: [1],
    explanation: 'Hosts in different subnets need a router.',
    wrong: { 0: 'The switch forwards frames at Layer 2.', 2: 'Serial cables are not used here.', 3: 'ARP is not disabled.' },
  },
  {
    id: `${ID}-q3`, lessonIds: [ID], domain: 'D1', objective: '1.6', difficulty: 'medium', type: 'single',
    prompt: 'The first ping between two new hosts shows one timeout and then replies. What is the usual reason?',
    choices: ['A broken cable', 'ARP resolution took place first', 'The wrong subnet mask', 'STP disabled the port permanently'], correct: [1],
    explanation: 'The first packet can be lost while ARP resolves the MAC address.',
    wrong: { 0: 'Later replies show the cable works.', 2: 'A wrong mask would keep failing.', 3: 'A permanently disabled port would keep failing.' },
  },
  {
    id: `${ID}-q4`, lessonIds: [ID], domain: 'D1', objective: '1.6', difficulty: 'easy', type: 'true-false',
    prompt: 'True or false: router interfaces usually need no shutdown before they work.',
    choices: ['True', 'False'], correct: [0],
    explanation: 'Router interfaces are administratively down by default.',
  },
  {
    id: `${ID}-q5`, lessonIds: [ID], domain: 'D1', objective: '1.6', difficulty: 'medium', type: 'multiple',
    prompt: 'Which TWO help you learn how packets move in Packet Tracer?',
    choices: ['Simulation mode', 'show mac address-table', 'Deleting the switch', 'Changing the background colour'], correct: [0, 1],
    explanation: 'Simulation mode steps through packets and the MAC table shows switch learning.',
  },
  {
    id: `${ID}-q6`, lessonIds: [ID], domain: 'D1', objective: '1.10', difficulty: 'easy', type: 'single',
    prompt: 'Where do you set a PC IP address in Packet Tracer?',
    choices: ['The CLI tab of the switch', 'The Desktop tab of the PC, IP Configuration', 'The Physical tab only', 'In the cable properties'], correct: [1],
    explanation: 'PC addressing is configured from the PC’s Desktop tab.',
    wrong: { 0: 'The switch CLI configures the switch.', 2: 'The Physical tab is for hardware.', 3: 'Cables have no IP settings.' },
  },
];

export const flashcards: Flashcard[] = [
  { id: `${ID}-hook`, lessonId: ID, domain: 'D1', category: 'concept', front: 'Pro tip: I-I-I-S?', back: 'Ilagay → Ikabit → I-configure → Subukan (at i-save).' },
  { id: `${ID}-f1`, lessonId: ID, domain: 'D1', category: 'concept', front: 'Straight-through vs crossover?', back: 'Unlike devices vs like devices.' },
  { id: `${ID}-f2`, lessonId: ID, domain: 'D1', category: 'concept', front: 'Where is PC addressing set?', back: 'Desktop tab → IP Configuration.' },
  { id: `${ID}-f3`, lessonId: ID, domain: 'D1', category: 'concept', front: 'Why may the first ping time out?', back: 'ARP has to resolve the destination MAC first.' },
  { id: `${ID}-f4`, lessonId: ID, domain: 'D1', category: 'command', front: 'Which command shows learned MACs?', back: 'show mac address-table.' },
  { id: `${ID}-f5`, lessonId: ID, domain: 'D1', category: 'concept', front: 'What is simulation mode for?', back: 'Stepping through packets such as ARP and ICMP.' },
  { id: `${ID}-f6`, lessonId: ID, domain: 'D1', category: 'concept', front: 'What belongs in a lab notebook?', back: 'Goal, addressing, commands, verification and mistakes.' },
];

export const lab: Lab = {
  id: `${ID}-lab`,
  lessonId: ID,
  title: 'Your first Packet Tracer network',
  tool: 'Packet Tracer',
  minutes: 30,
  objective: 'Build a two-PC network, watch ARP and ICMP in simulation mode and save the file.',
  steps: [
    'Open Packet Tracer and place two PCs and one 2960 switch.',
    'Connect each PC to the switch with a copper straight-through cable.',
    'Set 192.168.1.10/24 and 192.168.1.11/24 on the PCs.',
    'Ping from PC0 to PC1 twice and compare the results.',
    'In simulation mode filter ARP and ICMP and step through a ping.',
    'Run show mac address-table on the switch.',
    'Save the file and write a short lab notebook entry.',
  ],
  checklist: [
    'Devices connected with the right cable',
    'Ping succeeds',
    'ARP observed in simulation mode',
    'MAC table shows both PCs',
    'File saved',
  ],
  hints: [
    'Wait for the switch lights to turn green.',
    'Use arp -d on the PC to see ARP again.',
  ],
  solution: [
    'Both PCs in 192.168.1.0/24 connected to the switch.',
    'First the ARP request is broadcast, then the reply, then ICMP echo and reply.',
    'show mac address-table lists both PC MACs on Fa0/1 and Fa0/2.',
  ],
  breakIt: 'Change PC1 to a different subnet and describe the ping result and why.',
};
