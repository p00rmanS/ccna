import type { Flashcard, Lab, Lesson, Question } from '../../types';

const ID = 'vlan-lab';

export const lesson: Lesson = {
  id: ID,
  moduleId: '2.3',
  domain: 'D2',
  title: 'VLAN Lab: Prove Separation, Trunk Across Switches and Route Between VLANs',
  description: 'A guided build that proves VLANs separate traffic, carries them across a trunk and then connects them with router-on-a-stick.',
  whyMatters:
    'Madaling sabihin na “naghihiwalay ang VLAN”, pero kapag ikaw mismo ang nagpatunay gamit ang ping, MAC table at show commands, hindi mo na ito makakalimutan. Ito rin ang pinakamadalas na hands-on na gawain sa CCNA simulation.',
  objectives: [
    'Prove that hosts in different VLANs cannot reach each other at Layer 2',
    'Carry two VLANs across a trunk between switches',
    'Route between VLANs with router-on-a-stick',
    'Verify each stage with show commands',
    'Predict the effect of removing a VLAN from the trunk',
  ],
  estimatedMinutes: 45,
  difficulty: 'intermediate',
  keywords: ['VLAN lab', 'access port', 'trunk', 'router-on-a-stick', 'subinterface', 'dot1q', 'show vlan brief', 'show interfaces trunk', 'verification'],
  examObjectives: ['2.1', '2.2'],
  sections: [
    {
      type: 'explain',
      simple: [
        'The lab has three stages. First, two VLANs on one switch prove separation. Second, a trunk carries both VLANs to a second switch. Third, a router with one subinterface per VLAN lets them talk.',
        'At each stage you predict the result before testing it.',
      ],
      taglish: [
        'Tatlong yugto ang lab: **(1)** dalawang VLAN sa isang switch para **patunayan ang paghihiwalay**, **(2)** **trunk** na nagdadala ng parehong VLAN sa pangalawang switch, **(3)** **router-on-a-stick** para pag-usapin sila.',
        'Sa bawat yugto, **hulaan muna ang resulta bago subukan**. Kapag mali ang hula mo, doon ka matututo.',
        'Addressing: **VLAN 10 = 192.168.10.0/24**, **VLAN 20 = 192.168.20.0/24**; gateway ang `.1` ng bawat isa.',
      ],
      technical: [
        'Stage 1: hosts on VLAN 10 and VLAN 20 of the same switch cannot communicate without routing, even with addresses in the same subnet, because the switch forwards frames only within a VLAN. Stage 2: an 802.1Q trunk between the switches carries both VLANs; same-VLAN hosts on different switches communicate. Stage 3: a router connected by a trunk with subinterfaces (encapsulation dot1Q <vlan> followed by the gateway address) routes between the VLANs.',
        'Verification: show vlan brief (port membership), show interfaces trunk (mode, allowed, active), show ip interface brief on the router (subinterfaces up/up) and show ip route connected.',
      ],
    },
    {
      type: 'analogy',
      title: 'Dalawang silid at isang pinto',
      body: [
        'Two classrooms share the same building. A wall keeps them apart (VLANs). A corridor carries students from each class to the other building (trunk). Only the guidance office (router) lets a student of one class visit the other.',
      ],
      taglish: [
        'Dalawang klasrum sa iisang gusali: ang **pader** ang naghihiwalay (VLAN). Ang **pasilyo** ang nagdadala ng bawat klase sa kabilang gusali (trunk). Ang **guidance office (router)** lang ang nagpapahintulot na bumisita ang estudyante ng isang klase sa kabila.',
      ],
    },
    {
      type: 'hook',
      title: 'Hiwalay, Dala, Daan',
      trick: '**HIWALAY (VLAN) → DALA (trunk) → DAAN (router). Hulaan → subukan → i-verify.**',
      taglish: [
        '**Hiwalay**: access ports sa magkaibang VLAN.',
        '**Dala**: trunk sa pagitan ng switch at papunta sa router.',
        '**Daan**: subinterface na may `encapsulation dot1Q` at gateway IP.',
        'Bawat yugto: `show vlan brief`, `show interfaces trunk`, `ping`.',
      ],
      test: {
        question: 'Bago maglagay ng router, magkakausap ba ang VLAN 10 at VLAN 20 kahit parehong 192.168.1.x ang IP?',
        answer: 'Hindi. Hiwalay silang broadcast domain, kaya hindi makakarating ang ARP sa kabilang VLAN.',
      },
    },
    {
      type: 'deepdive',
      title: 'Yugto 1: Paghihiwalay sa isang switch',
      paragraphs: [
        'Sa SW1: gumawa ng `vlan 10` at `vlan 20`. Ilagay ang Fa0/1 sa VLAN 10 at Fa0/2 sa VLAN 20 (`switchport mode access`, `switchport access vlan N`).',
        'Bigyan ang PC1 ng 192.168.1.10 at PC2 ng 192.168.1.11 (sadyang parehong subnet). **Hula**: hindi magpi-ping. **Subukan** at tingnan ang `show mac address-table`: magkaiba ang VLAN ng dalawang MAC.',
        'Aral: kahit tama ang IP, pinaghihiwalay ng VLAN ang broadcast domain kaya hindi nakakarating ang ARP.',
      ],
      steps: [
        'vlan 10, vlan 20.',
        'Fa0/1 → access vlan 10; Fa0/2 → access vlan 20.',
        'Itakda ang IP at i-ping.',
        'show vlan brief at show mac address-table.',
      ],
      tricks: [
        'Kung nag-ping, malamang pareho ang VLAN: tingnan ang show vlan brief.',
        'Ibalik ang parehong PC sa VLAN 10 para patunayang ang VLAN ang dahilan.',
      ],
    },
    {
      type: 'deepdive',
      title: 'Yugto 2 at 3: Trunk at router-on-a-stick',
      paragraphs: [
        'Ngayon baguhin ang IP: PC1 192.168.10.10/24 (gw .1), PC2 192.168.20.10/24 (gw .1), at sa SW2 magdagdag ng PC3 (VLAN 10, 192.168.10.11) at PC4 (VLAN 20, 192.168.20.11). Gumawa ng VLAN 10 at 20 sa SW2.',
        'Trunk: sa pagitan ng SW1 at SW2 (`switchport mode trunk`), at sa pagitan ng SW1 at R1. **Hula**: PC1 → PC3 ✔; PC1 → PC2 ✘ (wala pang routing). Subukan.',
        'Router: `interface g0/0` → `no shutdown`; `interface g0/0.10` → `encapsulation dot1Q 10` → `ip address 192.168.10.1 255.255.255.0`; ganoon din sa `.20`. Subukan PC1 → PC2 ✔.',
        'Sirain: `switchport trunk allowed vlan remove 20` sa trunk papunta sa router. **Hula**: VLAN 20 hindi na makakalabas sa subnet niya. I-verify at ayusin gamit ang `add 20`.',
      ],
      steps: [
        'Trunk SW1–SW2 at SW1–R1.',
        'Subinterface .10 at .20 na may encapsulation at gateway.',
        'Ping same-VLAN at inter-VLAN.',
        'Alisin ang VLAN sa allowed list, obserbahan, ayusin.',
      ],
      tricks: [
        'Kailangan ang `no shutdown` sa physical interface bago gumana ang subinterfaces.',
        '`encapsulation dot1Q` muna bago ang `ip address`.',
      ],
    },
    {
      type: 'remember',
      title: 'Mga aral ng VLAN lab',
      items: [
        '**Magkaibang VLAN = magkaibang broadcast domain**, kahit parehong subnet.',
        '**Trunk ang nagdadala ng maraming VLAN; allowed list ang kumokontrol.**',
        '**Router-on-a-stick: subinterface bawat VLAN; encapsulation dot1Q bago ip address.**',
        '**Gateway ng PC = IP ng subinterface ng VLAN niya.**',
        '**Hulaan → subukan → i-verify gamit ang show.**',
      ],
    },
    { type: 'diagram', id: 'router-on-a-stick', caption: 'Isang trunk papunta sa router; isang subinterface bawat VLAN.' },
    {
      type: 'terms',
      items: [
        { term: 'Broadcast domain', definition: 'The set of devices that receive each other’s broadcasts; one per VLAN.' },
        { term: 'Trunk', definition: 'A link carrying multiple VLANs with 802.1Q tags.' },
        { term: 'Subinterface', definition: 'A logical interface on a router used for one VLAN.' },
        { term: 'Encapsulation dot1Q', definition: 'Command that assigns a subinterface to a VLAN.' },
        { term: 'Access port', definition: 'A port in a single VLAN for an endpoint.' },
        { term: 'Gateway', definition: 'The router address that hosts use to leave their VLAN.' },
        { term: 'Verification', definition: 'Proving with commands and tests that the design works.' },
      ],
    },
    {
      type: 'flow',
      title: 'Pagkakasunod ng lab',
      steps: [
        'Gumawa ng VLAN at ilagay ang access ports.',
        'Patunayan ang paghihiwalay.',
        'Magdagdag ng trunk at pangalawang switch.',
        'Idagdag ang router-on-a-stick.',
        'Sirain, hulaan ang epekto, ayusin.',
      ],
    },
    {
      type: 'cli',
      title: 'Configuration',
      transcript: `SW1(config)# vlan 10
SW1(config)# vlan 20
SW1(config)# interface fastEthernet 0/1
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config)# interface gigabitEthernet 0/1
SW1(config-if)# switchport mode trunk
R1(config)# interface gigabitEthernet 0/0
R1(config-if)# no shutdown
R1(config)# interface gigabitEthernet 0/0.10
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 192.168.10.1 255.255.255.0
R1(config)# interface gigabitEthernet 0/0.20
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# ip address 192.168.20.1 255.255.255.0`,
      copyable: 'vlan 10\nvlan 20\ninterface fastEthernet 0/1\nswitchport mode access\nswitchport access vlan 10\ninterface gigabitEthernet 0/1\nswitchport mode trunk\ninterface gigabitEthernet 0/0\nno shutdown\ninterface gigabitEthernet 0/0.10\nencapsulation dot1Q 10\nip address 192.168.10.1 255.255.255.0\ninterface gigabitEthernet 0/0.20\nencapsulation dot1Q 20\nip address 192.168.20.1 255.255.255.0',
      explain: [
        { line: 'switchport mode trunk', why: 'Lets the uplink carry VLAN 10 and 20 with 802.1Q tags.' },
        { line: 'no shutdown', why: 'Enables the physical interface so that its subinterfaces can come up.' },
        { line: 'encapsulation dot1Q 10', why: 'Binds the subinterface to VLAN 10; it must precede the IP address.' },
      ],
      note: 'Interface names depend on the router and switch models you place.',
    },
    { type: 'callout', kind: 'trap', text: 'Kung nakalimutan ang `no shutdown` sa physical interface ng router, **lahat ng subinterface ay down**.' },
    { type: 'callout', kind: 'tip', text: 'Isulat ang hula bago bawat ping. Ang pagkakaiba ng hula at resulta ang pinakamagandang aral.' },
    {
      type: 'list',
      variant: 'mistakes',
      title: 'Karaniwang pagkakamali',
      items: [
        'Forgetting to create the VLAN on the second switch.',
        'Missing the trunk between a switch and the router.',
        'Configuring the IP address before encapsulation dot1Q.',
        'Setting the wrong gateway on a PC.',
        'Skipping verification after each stage.',
      ],
    },
    {
      type: 'troubleshoot',
      title: 'Troubleshooting: Same VLAN gumagana, inter-VLAN hindi',
      scenario: 'PC1 reaches PC3 (both VLAN 10) but not PC2 (VLAN 20). The router is configured.',
      evidence: `R1# show ip interface brief
GigabitEthernet0/0       unassigned     YES unset  administratively down down
GigabitEthernet0/0.10    192.168.10.1   YES manual administratively down down`,
      question: 'Ano ang mali?',
      answer: 'The physical interface g0/0 was never enabled, so all its subinterfaces are down.',
      fix: 'interface gigabitEthernet 0/0 → no shutdown; verify the subinterfaces are up/up and retest.',
    },
    {
      type: 'challenge',
      title: 'Mini challenge',
      prompt: 'Magdagdag ng VLAN 30 (192.168.30.0/24) na may isang PC. Ilista ang lahat ng lugar na kailangang baguhin.',
      answer: 'Create VLAN 30 on both switches; assign the access port; make sure the trunks allow VLAN 30; add subinterface g0/0.30 with encapsulation dot1Q 30 and 192.168.30.1/24; give the PC an address and gateway .1.',
    },
    {
      type: 'list',
      variant: 'tips',
      title: 'Exam tips',
      items: [
        'One subnet per VLAN, one gateway per subnet.',
        'Trunk both switch-to-switch and switch-to-router links.',
        'Use show vlan brief and show interfaces trunk first.',
        'Physical interface up before subinterfaces.',
        'Predict before testing.',
      ],
    },
    {
      type: 'summary',
      points: [
        'VLANs separate broadcast domains.',
        'Trunks carry them between devices.',
        'Router-on-a-stick connects them.',
        'Verify each stage.',
        'Susunod: Trunking at STP lessons.',
      ],
    },
  ],
};

export const questions: Question[] = [
  {
    id: `${ID}-q1`, lessonIds: [ID], domain: 'D2', objective: '2.1', difficulty: 'easy', type: 'single',
    prompt: 'Two PCs with addresses in the same subnet are in different VLANs on one switch, with no router. What happens when one pings the other?',
    choices: ['It succeeds', 'It fails because VLANs are separate broadcast domains', 'It succeeds only once', 'The switch routes it'], correct: [1],
    explanation: 'ARP cannot cross VLAN boundaries without routing.',
    wrong: { 0: 'The VLANs separate the broadcast domains.', 2: 'It never succeeds without routing.', 3: 'A Layer 2 switch does not route.' },
  },
  {
    id: `${ID}-q2`, lessonIds: [ID], domain: 'D2', objective: '2.2', difficulty: 'medium', type: 'single',
    prompt: 'What must be configured on the link between a switch and a router for router-on-a-stick?',
    choices: ['Access mode in VLAN 1', 'A trunk', 'A routed port on the switch', 'EtherChannel only'], correct: [1],
    explanation: 'The router needs tagged frames from several VLANs, so the switch port is a trunk.',
    wrong: { 0: 'An access port carries only one VLAN.', 2: 'The switch port is Layer 2.', 3: 'EtherChannel is not required.' },
  },
  {
    id: `${ID}-q3`, lessonIds: [ID], domain: 'D2', objective: '2.1', difficulty: 'medium', type: 'single',
    prompt: 'All router subinterfaces show administratively down. What was most likely missed?',
    choices: ['no shutdown on the physical interface', 'A native VLAN', 'ip routing on the router', 'PortFast'], correct: [0],
    explanation: 'Subinterfaces cannot come up while the physical interface is shut down.',
    wrong: { 1: 'The native VLAN does not shut interfaces.', 2: 'Routers route by default.', 3: 'PortFast is a switch feature.' },
  },
  {
    id: `${ID}-q4`, lessonIds: [ID], domain: 'D2', objective: '2.1', difficulty: 'easy', type: 'true-false',
    prompt: 'True or false: each VLAN in a router-on-a-stick design needs its own gateway address.',
    choices: ['True', 'False'], correct: [0],
    explanation: 'Each VLAN is a separate subnet with its own gateway on a subinterface.',
  },
  {
    id: `${ID}-q5`, lessonIds: [ID], domain: 'D2', objective: '2.2', difficulty: 'medium', type: 'multiple',
    prompt: 'Which TWO commands verify the VLAN and trunk stages of this lab?',
    choices: ['show vlan brief', 'show interfaces trunk', 'show clock', 'show flash'], correct: [0, 1],
    explanation: 'show vlan brief shows port membership and show interfaces trunk shows trunk state.',
  },
  {
    id: `${ID}-q6`, lessonIds: [ID], domain: 'D2', objective: '2.1', difficulty: 'hard', type: 'single',
    prompt: 'VLAN 20 is removed from the allowed list of the trunk to the router. What is the effect?',
    choices: ['VLAN 20 hosts can no longer reach other subnets through the router', 'VLAN 10 stops working', 'The switch deletes VLAN 20', 'STP shuts the trunk'], correct: [0],
    explanation: 'VLAN 20 frames no longer reach the router, so its hosts cannot leave their subnet.',
    wrong: { 1: 'VLAN 10 is still allowed.', 2: 'The VLAN remains in the database.', 3: 'STP is unaffected.' },
  },
];

export const flashcards: Flashcard[] = [
  { id: `${ID}-hook`, lessonId: ID, domain: 'D2', category: 'switching', front: 'Pro tip: Hiwalay, Dala, Daan?', back: 'VLAN (hiwalay) → trunk (dala) → router (daan).' },
  { id: `${ID}-f1`, lessonId: ID, domain: 'D2', category: 'switching', front: 'Why can two VLANs not talk without routing?', back: 'They are separate broadcast domains.' },
  { id: `${ID}-f2`, lessonId: ID, domain: 'D2', category: 'command', front: 'Command that binds a subinterface to a VLAN?', back: 'encapsulation dot1Q <id>.' },
  { id: `${ID}-f3`, lessonId: ID, domain: 'D2', category: 'command', front: 'What must be done on the physical interface?', back: 'no shutdown.' },
  { id: `${ID}-f4`, lessonId: ID, domain: 'D2', category: 'switching', front: 'What carries VLANs between switches?', back: 'An 802.1Q trunk.' },
  { id: `${ID}-f5`, lessonId: ID, domain: 'D2', category: 'command', front: 'Which command shows VLAN membership?', back: 'show vlan brief.' },
  { id: `${ID}-f6`, lessonId: ID, domain: 'D2', category: 'switching', front: 'What is each PC’s gateway?', back: 'The subinterface address of its own VLAN.' },
];

export const lab: Lab = {
  id: `${ID}-lab`,
  lessonId: ID,
  title: 'VLAN separation, trunking and inter-VLAN routing',
  tool: 'Packet Tracer',
  minutes: 45,
  objective: 'Build the three stages, predict every ping and verify with show commands.',
  steps: [
    'Build SW1 with two PCs, create VLANs 10 and 20 and assign the ports.',
    'Give both PCs addresses in 192.168.1.0/24, predict and test the ping.',
    'Add SW2 with two more PCs, create the VLANs and trunk the switches; renumber to 192.168.10.0/24 and 192.168.20.0/24.',
    'Test same-VLAN and different-VLAN pings.',
    'Add R1 with a trunk and subinterfaces, set PC gateways and retest.',
    'Remove VLAN 20 from the router trunk, predict and observe, then add it back.',
  ],
  checklist: [
    'Separation proved',
    'Same-VLAN traffic crosses the trunk',
    'Inter-VLAN routing works',
    'Trunk fault predicted and fixed',
  ],
  hints: [
    'Use show interfaces trunk on both switches.',
    'Remember no shutdown on the router interface.',
  ],
  solution: [
    'Stage 1 ping fails; stage 2 same VLAN succeeds, different VLAN fails.',
    'With subinterfaces .10 and .20 and gateways set, all pings succeed.',
    'switchport trunk allowed vlan add 20 restores VLAN 20.',
  ],
  breakIt: 'Give a VLAN 20 PC the VLAN 10 gateway and describe the result.',
};
