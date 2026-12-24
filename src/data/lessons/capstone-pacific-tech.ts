import type { Flashcard, Lab, Lesson, Question } from '../../types';

const ID = 'capstone-pacific-tech';

export const lesson: Lesson = {
  id: ID,
  moduleId: '8.1',
  domain: 'D3',
  title: 'Capstone: Build the Pacific Tech Solutions Network',
  description: 'Design and configure a small company network end to end: VLANs, trunks, inter-VLAN routing, DHCP, OSPF, NAT, ACLs, port security and SSH.',
  whyMatters:
    'Dito pinagsasama ang lahat. Ang “Pacific Tech Solutions” ay kathang-isip na kompanya para sa pagsasanay. Kapag nabuo mo ito nang walang tinitingnang sagot at na-troubleshoot ang sarili mong mali, malaki na ang kumpiyansa mo para sa performance-based na tanong.',
  objectives: [
    'Plan addressing and VLANs from requirements',
    'Configure VLANs, trunks and router-on-a-stick with DHCP',
    'Connect a branch with single-area OSPF and a default route',
    'Provide internet access with PAT and protect segments with an ACL',
    'Harden access with SSH, port security and verify everything end to end',
  ],
  estimatedMinutes: 120,
  difficulty: 'exam',
  keywords: ['capstone', 'integration', 'VLAN', 'trunk', 'router-on-a-stick', 'DHCP', 'OSPF', 'NAT', 'PAT', 'ACL', 'port security', 'SSH', 'design'],
  examObjectives: ['2.1', '3.4', '4.1', '4.6', '5.6'],
  sections: [
    {
      type: 'explain',
      simple: [
        'The head office has a router R1, two switches, and VLANs for staff, guests and management. A branch router R2 connects to R1 and runs OSPF. R1 provides DHCP, translates addresses with PAT toward the ISP and blocks guests from internal networks.',
        'Build it in stages and verify each stage before moving on.',
      ],
      taglish: [
        'Ang head office ay may router **R1**, dalawang switch at mga VLAN: **10 Staff**, **20 Guest**, **99 Management**. Ang branch router **R2** ay nakakonekta sa R1 at gumagamit ng **OSPF**. Ang R1 ang nagbibigay ng **DHCP**, **PAT** papuntang ISP at **ACL** para hindi maabot ng guest ang panloob na network.',
        '**Buuin sa yugto at i-verify bawat yugto** bago lumipat. Kapag may sira, mas madaling hanapin dahil kakagawa mo lang ng bahaging iyon.',
        'Subukan muna **nang hindi tinitingnan ang solution**; gamitin lang ang hint.',
      ],
      technical: [
        'Addressing: VLAN 10 192.168.10.0/24, VLAN 20 192.168.20.0/24, VLAN 99 (native, management) 192.168.99.0/24; R1–R2 link 10.0.12.0/30; branch LAN 192.168.30.0/24; R1–ISP 203.0.113.0/30 with R1 at .2 and the ISP at .1.',
        'R1 subinterfaces .10, .20 and .99 (native) provide gateways at .1. DHCP pools serve VLANs 10 and 20 directly from R1. OSPF area 0 runs between R1 and R2; R1 originates a default route. PAT translates the three user networks to R1’s WAN address. An extended ACL inbound on the guest subinterface blocks guest access to the internal networks and permits the rest.',
      ],
    },
    {
      type: 'analogy',
      title: 'Pagtatayo ng gusali',
      body: [
        'You do not paint the walls before the foundation is poured. Build the network bottom-up: cables and VLANs first, then routing, then services, then security, checking each floor.',
      ],
      taglish: [
        'Hindi ka nagpipintura ng pader bago ang pundasyon. Buuin ang network **mula sa ibaba**: cable at VLAN, saka routing, saka serbisyo, saka seguridad, at **i-inspeksyon ang bawat palapag**.',
      ],
    },
    {
      type: 'hook',
      title: 'VRDONS',
      trick: '**VLAN → Routing (inter-VLAN) → DHCP → OSPF → NAT → Security. I-verify bawat letra.**',
      taglish: [
        '**V**LAN at trunk, **R**outing (subinterface), **D**HCP, **O**SPF, **N**AT, **S**ecurity (ACL, SSH, port security).',
        'Pagkatapos ng bawat letra, mag-ping at mag-show.',
        'Kapag pumalya, hanapin sa huling ginawa mo.',
      ],
      test: {
        question: 'Bakit kailangang nasa NAT ACL ang branch LAN 192.168.30.0/24?',
        answer: 'Dahil dumadaan ang trapiko ng branch sa R1 palabas ng internet; kung hindi ito kasama sa NAT ACL, mananatili itong private at walang babalik na reply.',
      },
    },
    {
      type: 'deepdive',
      title: 'Yugto 1–3: VLAN, inter-VLAN at DHCP',
      paragraphs: [
        'Sa SW1 at SW2: gumawa ng VLAN 10, 20, 99. Trunk ang SW1–SW2 at SW1–R1 na may **native VLAN 99** sa magkabilang dulo. Access ports: staff sa VLAN 10, guest sa VLAN 20, na may `spanning-tree portfast` at `bpduguard`. Management SVI: SW1 192.168.99.2, SW2 192.168.99.3, `ip default-gateway 192.168.99.1`.',
        'R1: `g0/0` `no shutdown`; `.10` (`encapsulation dot1Q 10`, 192.168.10.1), `.20` (`dot1Q 20`, 192.168.20.1), `.99` (`dot1Q 99 native`, 192.168.99.1).',
        'DHCP sa R1: `ip dhcp excluded-address 192.168.10.1 192.168.10.20` (at 20), tapos `ip dhcp pool STAFF` at `GUEST` na may network, default-router at dns-server. Walang helper dahil nasa router mismo ang server.',
        'Verify: `show vlan brief`, `show interfaces trunk`, `show ip dhcp binding`, ping mula staff PC sa gateway.',
      ],
      steps: [
        'VLAN at trunk sa mga switch (native 99).',
        'Subinterfaces sa R1.',
        'DHCP pools at excluded addresses.',
        'Management SVI at default gateway.',
        'Verify: PC may IP; ping gateway; ping SW SVI.',
      ],
      tricks: [
        'Native VLAN 99 sa switch trunk = `encapsulation dot1Q 99 native` sa router.',
        'Kapag 169.254 ang PC, tingnan ang VLAN ng port at ang pool network.',
      ],
    },
    {
      type: 'deepdive',
      title: 'Yugto 4–6: OSPF, NAT at seguridad',
      paragraphs: [
        'OSPF: R1 `router ospf 1`, `router-id 1.1.1.1`, `network 10.0.12.0 0.0.0.3 area 0`, `network 192.168.0.0 0.0.255.255 area 0`, `passive-interface` sa mga subinterface; `ip route 0.0.0.0 0.0.0.0 203.0.113.1` at `default-information originate`. R2: `router-id 2.2.2.2`, network statements para sa 10.0.12.0/30 at 192.168.30.0/24.',
        'NAT (PAT) sa R1: `ip nat inside` sa `.10`, `.20`, `.99` at sa interface papunta sa R2; `ip nat outside` sa papunta ISP. `access-list 1 permit 192.168.10.0 0.0.0.255` (at .20, .30, .99 kung kailangan); `ip nat inside source list 1 interface g0/1 overload`.',
        'ACL ng guest (inbound sa `.20`): `deny ip 192.168.20.0 0.0.0.255 192.168.10.0 0.0.0.255`, ganoon din sa 99 at 30; saka `permit ip any any`. SSH: hostname, domain, `crypto key generate rsa`, local user, `transport input ssh`. Port security: maximum 2, sticky, violation restrict sa access ports.',
        'Verify: `show ip ospf neighbor` (FULL), `show ip route`, `show ip nat translations`, `show access-lists`, `show port-security`.',
      ],
      steps: [
        'OSPF at default route; check FULL.',
        'PAT at ping sa ISP mula staff, guest at branch.',
        'Guest ACL; patunayang hindi maabot ang staff pero abot ang internet.',
        'SSH at port security.',
        'Final verification table.',
      ],
      tricks: [
        'Ang ISP router ay kailangang may ruta pabalik sa 203.0.113.0/30 lang (connected) dahil naka-NAT na.',
        'Sa ACL, ang `permit ip any any` sa dulo ang nagpapahintulot ng DHCP at internet.',
      ],
    },
    {
      type: 'remember',
      title: 'Capstone checklist na pang-exam',
      items: [
        '**Native VLAN dapat magtugma sa switch at sa router (dot1Q N native).**',
        '**DHCP sa router mismo = walang helper; excluded muna ang gateway.**',
        '**OSPF: passive sa user subinterfaces; default-information originate para sa default.**',
        '**NAT ACL dapat sakop ang lahat ng inside subnet, kasama ang branch.**',
        '**Guest ACL: deny internal muna, permit any sa dulo, inbound sa guest subinterface.**',
      ],
    },
    { type: 'diagram', id: 'capstone-topology', caption: 'Topology ng Pacific Tech Solutions (kathang-isip).' },
    {
      type: 'terms',
      items: [
        { term: 'Requirement', definition: 'A statement of what the network must do, used to drive the design.' },
        { term: 'Addressing plan', definition: 'The table of networks, devices and addresses used by the design.' },
        { term: 'Staged build', definition: 'Configuring and verifying one layer or feature at a time.' },
        { term: 'Default route origination', definition: 'Advertising a default route into OSPF with default-information originate.' },
        { term: 'PAT', definition: 'Translating many inside hosts to one address using port numbers.' },
        { term: 'Segmentation', definition: 'Separating users into VLANs and subnets with controlled access.' },
        { term: 'Hardening', definition: 'Reducing risk by disabling weak services and limiting access.' },
      ],
    },
    {
      type: 'flow',
      title: 'Pagkakasunod ng build',
      steps: [
        'VLAN at trunk.',
        'Inter-VLAN routing at DHCP.',
        'OSPF sa branch at default route.',
        'PAT papuntang ISP.',
        'ACL, SSH at port security; final verification.',
      ],
    },
    {
      type: 'cli',
      title: 'Mahahalagang bahagi ng R1',
      transcript: `R1(config)# interface gigabitEthernet 0/0.99
R1(config-subif)# encapsulation dot1Q 99 native
R1(config-subif)# ip address 192.168.99.1 255.255.255.0
R1(config)# router ospf 1
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 10.0.12.0 0.0.0.3 area 0
R1(config-router)# network 192.168.0.0 0.0.255.255 area 0
R1(config-router)# default-information originate
R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1
R1(config)# access-list 1 permit 192.168.0.0 0.0.255.255
R1(config)# ip nat inside source list 1 interface gigabitEthernet 0/1 overload`,
      copyable: 'interface gigabitEthernet 0/0.99\nencapsulation dot1Q 99 native\nip address 192.168.99.1 255.255.255.0\nrouter ospf 1\nrouter-id 1.1.1.1\nnetwork 10.0.12.0 0.0.0.3 area 0\nnetwork 192.168.0.0 0.0.255.255 area 0\ndefault-information originate\nip route 0.0.0.0 0.0.0.0 203.0.113.1\naccess-list 1 permit 192.168.0.0 0.0.255.255\nip nat inside source list 1 interface gigabitEthernet 0/1 overload',
      explain: [
        { line: 'encapsulation dot1Q 99 native', why: 'Matches the native VLAN 99 configured on the switch trunk.' },
        { line: 'network 192.168.0.0 0.0.255.255 area 0', why: 'Enables OSPF on every interface in 192.168.x.x, including the VLAN subinterfaces.' },
        { line: 'default-information originate', why: 'Shares R1’s default route with the branch router.' },
        { line: 'access-list 1 permit 192.168.0.0 0.0.255.255', why: 'Selects all inside 192.168 networks, including the branch LAN, for translation.' },
      ],
      note: 'Remember ip nat inside and ip nat outside on the interfaces, and passive-interface for the user subinterfaces.',
    },
    { type: 'callout', kind: 'trap', text: 'Ang **ip nat inside** ay dapat nasa **lahat** ng interface na pinagmumulan ng inside traffic, pati ang interface papunta sa R2.' },
    { type: 'callout', kind: 'tip', text: 'Gumawa ng talaan ng verification: bawat requirement → command → inaasahang resulta. Iyan ang iyong sariling “grading sheet”.' },
    {
      type: 'list',
      variant: 'mistakes',
      title: 'Karaniwang pagkakamali',
      items: [
        'Native VLAN mismatch between switch and router.',
        'Forgetting the branch subnet in the NAT access list.',
        'Missing default-information originate, so the branch has no internet.',
        'Placing the guest ACL outbound or on the wrong subinterface.',
        'Not saving configurations.',
      ],
    },
    {
      type: 'troubleshoot',
      title: 'Troubleshooting: Walang internet ang branch',
      scenario: 'Head office users reach the internet but branch users cannot. The branch can ping R1.',
      evidence: `R2# show ip route
Gateway of last resort is not set
O  192.168.10.0/24 [110/2] via 10.0.12.1
R1# show running-config | section router ospf
router ospf 1
 network 10.0.12.0 0.0.0.3 area 0
 network 192.168.0.0 0.0.255.255 area 0`,
      question: 'Ano ang kulang?',
      answer: 'R1 does not originate a default route into OSPF, so R2 has no gateway of last resort.',
      fix: 'On R1 add default-information originate under router ospf 1 (the static default must exist). Verify O*E2 on R2, and confirm 192.168.30.0/24 is included in the NAT ACL.',
    },
    {
      type: 'challenge',
      title: 'Mini challenge',
      prompt: 'Dagdagan ang requirement: ang staff lang ang makaka-SSH sa mga device. Anong command at saan?',
      answer: 'access-list 10 permit 192.168.10.0 0.0.0.255, then on every managed device: line vty 0 15 → access-class 10 in (with SSH enabled and transport input ssh).',
    },
    {
      type: 'list',
      variant: 'tips',
      title: 'Exam tips',
      items: [
        'Verify after every stage.',
        'Write the addressing table first.',
        'Check both directions: return routes and NAT.',
        'Match native VLANs.',
        'Save your configurations.',
      ],
    },
    {
      type: 'summary',
      points: [
        'The capstone combines switching, routing, services and security.',
        'Build in stages and verify each.',
        'Most failures are mismatches or a missing direction.',
        'Practise until you can build it without the solution.',
        'Susunod: exam readiness at timed practice.',
      ],
    },
  ],
};

export const questions: Question[] = [
  {
    id: `${ID}-q1`, lessonIds: [ID], domain: 'D3', objective: '3.4', difficulty: 'medium', type: 'single',
    prompt: 'The branch router learns head office routes by OSPF but has no gateway of last resort. What should be configured on R1?',
    choices: ['default-information originate', 'passive-interface default', 'ip helper-address', 'switchport mode trunk'], correct: [0],
    explanation: 'default-information originate advertises R1’s default route into OSPF.',
    wrong: { 1: 'It would stop hellos on all interfaces.', 2: 'The helper relays DHCP.', 3: 'This is a switch port command.' },
  },
  {
    id: `${ID}-q2`, lessonIds: [ID], domain: 'D2', objective: '2.1', difficulty: 'medium', type: 'single',
    prompt: 'The switch trunk uses native VLAN 99. What does the router need on its subinterface for VLAN 99?',
    choices: ['encapsulation dot1Q 99 native', 'encapsulation dot1Q 1', 'no encapsulation', 'switchport native vlan 99'], correct: [0],
    explanation: 'The native keyword tells the router that VLAN 99 frames are untagged.',
    wrong: { 1: 'That binds VLAN 1.', 2: 'A subinterface needs encapsulation.', 3: 'That is a switch command.' },
  },
  {
    id: `${ID}-q3`, lessonIds: [ID], domain: 'D4', objective: '4.1', difficulty: 'hard', type: 'single',
    prompt: 'Branch users cannot reach the internet although routing to R1 works. The NAT ACL permits only 192.168.10.0/24 and 192.168.20.0/24. What is wrong?',
    choices: ['The branch subnet is not selected for translation', 'OSPF must be disabled', 'The ACL blocks the ISP', 'PAT cannot use an interface'], correct: [0],
    explanation: 'Only matched addresses are translated, so branch traffic leaves untranslated.',
    wrong: { 1: 'OSPF is needed for routing.', 2: 'The NAT ACL does not filter.', 3: 'PAT commonly uses an interface with overload.' },
  },
  {
    id: `${ID}-q4`, lessonIds: [ID], domain: 'D5', objective: '5.6', difficulty: 'medium', type: 'single',
    prompt: 'Where should an extended ACL that blocks guests from internal networks be applied?',
    choices: ['Inbound on the guest subinterface', 'Outbound on the ISP interface', 'Inbound on the staff subinterface', 'On the VTY lines'], correct: [0],
    explanation: 'An extended ACL near the source (inbound from the guest network) stops the traffic early.',
    wrong: { 1: 'That affects internet traffic from everyone.', 2: 'That filters staff, not guests.', 3: 'VTY lines control management access only.' },
  },
  {
    id: `${ID}-q5`, lessonIds: [ID], domain: 'D4', objective: '4.6', difficulty: 'easy', type: 'true-false',
    prompt: 'True or false: when the router that is the VLAN gateway is also the DHCP server, an ip helper-address is not required.',
    choices: ['True', 'False'], correct: [0],
    explanation: 'The router receives the broadcast directly on that subinterface.',
  },
  {
    id: `${ID}-q6`, lessonIds: [ID], domain: 'D3', objective: '3.4', difficulty: 'medium', type: 'multiple',
    prompt: 'Which TWO verify that the branch routing works?',
    choices: ['show ip ospf neighbor', 'show ip route', 'show vlan brief on R2', 'show clock'], correct: [0, 1],
    explanation: 'Neighbor state and the routing table confirm OSPF adjacency and learned routes.',
  },
];

export const flashcards: Flashcard[] = [
  { id: `${ID}-hook`, lessonId: ID, domain: 'D3', category: 'concept', front: 'Pro tip: VRDONS?', back: 'VLAN → Routing → DHCP → OSPF → NAT → Security.' },
  { id: `${ID}-f1`, lessonId: ID, domain: 'D3', category: 'command', front: 'How does R2 get a default route from R1?', back: 'default-information originate on R1.' },
  { id: `${ID}-f2`, lessonId: ID, domain: 'D2', category: 'command', front: 'Native VLAN on router subinterface?', back: 'encapsulation dot1Q <id> native.' },
  { id: `${ID}-f3`, lessonId: ID, domain: 'D4', category: 'concept', front: 'What must a NAT ACL cover?', back: 'Every inside subnet that needs translation.' },
  { id: `${ID}-f4`, lessonId: ID, domain: 'D5', category: 'concept', front: 'Where is the guest-blocking extended ACL?', back: 'Inbound on the guest subinterface.' },
  { id: `${ID}-f5`, lessonId: ID, domain: 'D4', category: 'concept', front: 'When is a DHCP helper not needed?', back: 'When the router itself is the DHCP server on that subnet.' },
  { id: `${ID}-f6`, lessonId: ID, domain: 'D3', category: 'concept', front: 'Best capstone habit?', back: 'Build in stages and verify each one.' },
];

export const lab: Lab = {
  id: `${ID}-lab`,
  lessonId: ID,
  title: 'Pacific Tech Solutions: build it end to end',
  tool: 'Packet Tracer',
  minutes: 120,
  objective: 'Configure the whole company network from requirements, verify every feature and repair your own faults.',
  steps: [
    'Build the topology and write the addressing table.',
    'Configure VLANs, trunks, access ports and management SVIs.',
    'Configure router-on-a-stick and DHCP on R1; prove staff and guest PCs get addresses.',
    'Configure OSPF between R1 and R2 and a default route toward the ISP with origination.',
    'Configure PAT and verify internet access from all user networks.',
    'Apply the guest ACL, SSH-only management and port security.',
    'Complete a verification table for every requirement, then save all devices.',
  ],
  checklist: [
    'Staff, guest and branch users reach the internet',
    'Guests cannot reach staff, management or branch networks',
    'OSPF neighbours FULL and default learned on R2',
    'DHCP bindings visible',
    'SSH works and Telnet is refused',
    'Port security configured and verified',
  ],
  hints: [
    'Test each stage before the next.',
    'If the branch has no internet, check both the default origination and the NAT ACL.',
  ],
  solution: [
    'R1 subinterfaces: .10 192.168.10.1, .20 192.168.20.1, .99 192.168.99.1 native; DHCP pools STAFF and GUEST with excluded gateways.',
    'OSPF area 0 on 10.0.12.0/30 and 192.168.0.0/16, default-information originate with ip route 0.0.0.0 0.0.0.0 203.0.113.1.',
    'PAT: ACL for 192.168.0.0/16, ip nat inside on internal interfaces, outside on WAN, overload.',
    'Guest ACL inbound on .20: deny to 192.168.10.0, 192.168.30.0 and 192.168.99.0, permit ip any any.',
  ],
  breakIt: 'Have someone change one setting (native VLAN, ACL order or NAT role) and find it using show commands only.',
};
