import type { TaglishExtra, TaglishOverlay } from './index';
import { wrongNotes as W } from './helpers';

const basic: Record<string, TaglishOverlay> = {
  'packet-tracer-bootcamp': {
    terms: [
      'Ang lugar kung saan inilalagay ang mga device at cable.',
      'Ang command line ng router o switch.',
      'Ang mga simulated na application ng PC, kasama ang IP configuration at command prompt.',
      'Mode na ipinapakita ang mga packet nang hakbang-hakbang.',
      'Protocol data unit: ang packet o frame na sini-simulate.',
      'Cable para sa magkaibang uri ng device tulad ng PC papunta sa switch.',
      'Cable para sa magkatulad na device tulad ng switch papunta sa switch.',
    ],
    cli: [
      'Lumilipat mula user EXEC papunta sa privileged EXEC para ganap na gumana ang show commands.',
      'Ipinapakita kung aling MAC address ang natutunan sa aling port.',
      'Mabilis na ipinapakita ang estado ng bawat interface.',
    ],
    verify: [],
    questions: [
      'Straight-through ang gamit ng magkaibang uri ng device.',
      'Ang mga host sa magkaibang subnet ay nangangailangan ng router.',
      'Maaaring mawala ang unang packet habang nire-resolve ng ARP ang MAC address.',
      'Ang router interfaces ay administratively down bilang default.',
      'Ipinapakita ng simulation mode ang mga packet nang hakbang-hakbang at ng MAC table ang switch learning.',
      'Kino-configure ang PC addressing mula sa Desktop tab ng PC.',
    ],
  },
  'vlan-lab': {
    terms: [
      'Hanay ng mga device na tumatanggap ng broadcast ng isa’t isa; isa bawat VLAN.',
      'Link na nagdadala ng maraming VLAN gamit ang 802.1Q tags.',
      'Logical interface sa router na ginagamit para sa isang VLAN.',
      'Command na nagtatalaga ng subinterface sa VLAN.',
      'Port sa iisang VLAN para sa endpoint.',
      'Ang address ng router na ginagamit ng mga host para makalabas sa VLAN nila.',
      'Pagpapatunay gamit ang commands at tests na gumagana ang disenyo.',
    ],
    cli: [
      'Pinapahintulutan ang uplink na magdala ng VLAN 10 at 20 na may 802.1Q tags.',
      'Binubuksan ang physical interface para makapag-up ang mga subinterface nito.',
      'Itinatali ang subinterface sa VLAN 10; dapat mauna ito bago ang IP address.',
    ],
    verify: [],
    questions: [
      'Hindi makatatawid ang ARP sa hangganan ng VLAN nang walang routing.',
      'Kailangan ng router ang tagged frames mula sa maraming VLAN, kaya trunk ang switch port.',
      'Hindi makapag-up ang mga subinterface habang naka-shutdown ang physical interface.',
      'Bawat VLAN ay hiwalay na subnet na may sariling gateway sa subinterface.',
      'Ipinapakita ng show vlan brief ang membership ng port at ng show interfaces trunk ang estado ng trunk.',
      'Hindi na umaabot sa router ang frames ng VLAN 20, kaya hindi makalabas ng subnet ang mga host nito.',
    ],
  },
  'capstone-pacific-tech': {
    terms: [
      'Pahayag ng dapat gawin ng network, na gabay sa disenyo.',
      'Talaan ng mga network, device at address na ginagamit sa disenyo.',
      'Pag-configure at pag-verify ng isang layer o feature bawat pagkakataon.',
      'Pag-advertise ng default route sa OSPF gamit ang default-information originate.',
      'Pag-translate ng maraming inside host sa isang address gamit ang port numbers.',
      'Paghihiwalay ng users sa mga VLAN at subnet na may kontroladong access.',
      'Pagbawas ng panganib sa pamamagitan ng pagpatay ng mahihinang serbisyo at paglimita ng access.',
    ],
    cli: [
      'Tinutugma ang native VLAN 99 na naka-configure sa switch trunk.',
      'Ini-enable ang OSPF sa bawat interface sa 192.168.x.x, kasama ang VLAN subinterfaces.',
      'Ibinabahagi ang default route ng R1 sa branch router.',
      'Pinipili ang lahat ng inside na 192.168 network, kasama ang branch LAN, para i-translate.',
    ],
    verify: [],
    questions: [
      'Ina-advertise ng default-information originate ang default route ng R1 sa OSPF.',
      'Sinasabi ng native keyword sa router na untagged ang frames ng VLAN 99.',
      'Ang mga address na tumutugma lang ang tina-translate, kaya lumalabas nang hindi translated ang branch traffic.',
      'Ang extended ACL malapit sa source (inbound mula sa guest network) ay maagang humaharang ng trapiko.',
      'Direktang natatanggap ng router ang broadcast sa subinterface na iyon.',
      'Kinukumpirma ng neighbor state at routing table ang OSPF adjacency at mga natutunang ruta.',
    ],
  },
  'exam-readiness': {
    terms: [
      'Porsiyento ng exam na nakalaan sa isang domain.',
      'Gawain kung saan mag-configure o mag-analisa ka ng simulated na network.',
      'Tanong kung saan itinutugma o inaayos ang mga item.',
      'Pag-aaral na nakatuon sa mga lesson na may pinakamababang accuracy sa practice.',
      'Pag-alis ng halatang maling pagpipilian bago sumagot.',
      'Ang una mong practice score, panukat ng pag-unlad.',
      'Ang blueprint na umiiral sa petsa ng exam mo, tulad ng v1.1 o v2.0.',
    ],
    cli: [],
    verify: [],
    questions: [
      'Inilalapat ang longest prefix match bago ang administrative distance.',
      '2^4 − 2 = 14.',
      'Ang BPDU Guard ay nag-e-err-disable ng port na tumanggap ng BPDU.',
      'Ang severity 4 ay Warnings.',
      'Ang WPA2 ay gumagamit ng AES na may CCMP.',
      'Pinapalitan ng PUT ang resource at bahagyang ina-update ng PATCH.',
    ],
  },
};

const extra: Record<string, TaglishExtra> = {
  'packet-tracer-bootcamp': {
    cards: [
      'Magkaibang device laban sa magkatulad na device.',
      'Desktop tab → IP Configuration.',
      'Kailangang i-resolve muna ng ARP ang destination MAC.',
      'show mac address-table.',
      'Pagsunod sa mga packet nang hakbang-hakbang tulad ng ARP at ICMP.',
      'Layunin, addressing, commands, verification at mga pagkakamali.',
    ],
    lab: {
      objective: 'Gumawa ng network na may dalawang PC, panoorin ang ARP at ICMP sa simulation mode at i-save ang file.',
      steps: [
        'Buksan ang Packet Tracer at maglagay ng dalawang PC at isang 2960 switch.',
        'Ikonekta ang bawat PC sa switch gamit ang copper straight-through cable.',
        'Itakda ang 192.168.1.10/24 at 192.168.1.11/24 sa mga PC.',
        'Mag-ping mula PC0 papunta PC1 nang dalawang beses at ihambing ang resulta.',
        'Sa simulation mode i-filter ang ARP at ICMP at sundan ang ping nang hakbang-hakbang.',
        'Patakbuhin ang show mac address-table sa switch.',
        'I-save ang file at sumulat ng maikling entry sa lab notebook.',
      ],
      checklist: [
        'Naikabit ang mga device gamit ang tamang cable',
        'Tagumpay ang ping',
        'Naobserbahan ang ARP sa simulation mode',
        'Ipinapakita ng MAC table ang dalawang PC',
        'Na-save ang file',
      ],
      hints: [
        'Hintaying maging berde ang mga ilaw ng switch.',
        'Gamitin ang arp -d sa PC para makita muli ang ARP.',
      ],
      solution: [
        'Parehong PC ay nasa 192.168.1.0/24 na nakakonekta sa switch.',
        'Una ang ARP request na broadcast, tapos ang reply, tapos ang ICMP echo at reply.',
        'Inililista ng show mac address-table ang dalawang MAC ng PC sa Fa0/1 at Fa0/2.',
      ],
      breakIt: 'Palitan ang PC1 sa ibang subnet at ilarawan ang resulta ng ping at kung bakit.',
    },
    wrong: W(6, {
      0: { 0: 'Ang crossover ay para sa magkatulad na device.', 2: 'Ang console ay para sa out-of-band CLI.', 3: 'Ang serial ay para sa WAN serial links.' },
      1: { 0: 'Layer 2 ang pagpapasa ng frame ng switch.', 2: 'Hindi ginagamit ang serial cable dito.', 3: 'Hindi naka-disable ang ARP.' },
      2: { 0: 'Ipinapakita ng mga susunod na reply na gumagana ang cable.', 2: 'Ang maling mask ay patuloy na papalya.', 3: 'Ang permanenteng naka-disable na port ay patuloy na papalya.' },
      5: { 0: 'Kino-configure ng switch CLI ang switch.', 2: 'Para sa hardware ang Physical tab.', 3: 'Walang IP settings ang cable.' },
    }),
  },
  'vlan-lab': {
    cards: [
      'Magkahiwalay silang broadcast domain.',
      'encapsulation dot1Q <id>.',
      'no shutdown.',
      'Isang 802.1Q trunk.',
      'show vlan brief.',
      'Ang subinterface address ng sarili nitong VLAN.',
    ],
    lab: {
      objective: 'Buuin ang tatlong yugto, hulaan ang bawat ping at i-verify gamit ang show commands.',
      steps: [
        'Buuin ang SW1 na may dalawang PC, gumawa ng VLAN 10 at 20 at i-assign ang mga port.',
        'Bigyan ang dalawang PC ng address sa 192.168.1.0/24, hulaan at subukan ang ping.',
        'Idagdag ang SW2 na may dalawa pang PC, gawin ang mga VLAN at i-trunk ang mga switch; palitan ang numbering sa 192.168.10.0/24 at 192.168.20.0/24.',
        'Subukan ang ping sa iisang VLAN at sa magkaibang VLAN.',
        'Idagdag ang R1 na may trunk at subinterfaces, itakda ang gateway ng mga PC at subukan muli.',
        'Alisin ang VLAN 20 sa router trunk, hulaan at obserbahan, saka ibalik.',
      ],
      checklist: [
        'Napatunayan ang paghihiwalay',
        'Tumatawid sa trunk ang trapiko ng iisang VLAN',
        'Gumagana ang inter-VLAN routing',
        'Nahulaan at naayos ang trunk fault',
      ],
      hints: [
        'Gamitin ang show interfaces trunk sa dalawang switch.',
        'Alalahanin ang no shutdown sa router interface.',
      ],
      solution: [
        'Yugto 1 pumapalya ang ping; yugto 2 tagumpay ang iisang VLAN, pumapalya ang magkaiba.',
        'Kapag may subinterfaces .10 at .20 at nakatakda ang gateway, tagumpay ang lahat ng ping.',
        'Ibinabalik ng switchport trunk allowed vlan add 20 ang VLAN 20.',
      ],
      breakIt: 'Bigyan ang isang PC sa VLAN 20 ng gateway ng VLAN 10 at ilarawan ang resulta.',
    },
    wrong: W(6, {
      0: { 0: 'Pinaghihiwalay ng mga VLAN ang broadcast domain.', 2: 'Hindi ito magtatagumpay nang walang routing.', 3: 'Hindi nagro-route ang Layer 2 switch.' },
      1: { 0: 'Isang VLAN lang ang dala ng access port.', 2: 'Layer 2 ang switch port.', 3: 'Hindi kailangan ang EtherChannel.' },
      2: { 1: 'Hindi isinasara ng native VLAN ang mga interface.', 2: 'Nagro-route ang router bilang default.', 3: 'Switch feature ang PortFast.' },
      5: { 1: 'Pinapayagan pa rin ang VLAN 10.', 2: 'Nananatili ang VLAN sa database.', 3: 'Hindi apektado ang STP.' },
    }),
  },
  'capstone-pacific-tech': {
    cards: [
      'default-information originate sa R1.',
      'encapsulation dot1Q <id> native.',
      'Bawat inside subnet na kailangang i-translate.',
      'Inbound sa guest subinterface.',
      'Kapag ang router mismo ang DHCP server sa subnet na iyon.',
      'Buuin nang paunti-unti at i-verify ang bawat yugto.',
    ],
    lab: {
      objective: 'I-configure ang buong network ng kompanya mula sa mga requirement, i-verify ang bawat feature at ayusin ang sarili mong mga mali.',
      steps: [
        'Buuin ang topology at isulat ang addressing table.',
        'I-configure ang mga VLAN, trunk, access port at management SVI.',
        'I-configure ang router-on-a-stick at DHCP sa R1; patunayang nakakakuha ng address ang staff at guest PC.',
        'I-configure ang OSPF sa pagitan ng R1 at R2 at default route papunta sa ISP na may origination.',
        'I-configure ang PAT at i-verify ang internet access mula sa lahat ng user network.',
        'Ilapat ang guest ACL, SSH-only management at port security.',
        'Kumpletuhin ang verification table para sa bawat requirement, saka i-save ang lahat ng device.',
      ],
      checklist: [
        'Naaabot ng staff, guest at branch users ang internet',
        'Hindi maabot ng guests ang staff, management o branch networks',
        'FULL ang OSPF neighbours at natutunan ang default sa R2',
        'Nakikita ang DHCP bindings',
        'Gumagana ang SSH at tinatanggihan ang Telnet',
        'Naka-configure at na-verify ang port security',
      ],
      hints: [
        'Subukan ang bawat yugto bago ang susunod.',
        'Kung walang internet ang branch, tingnan ang default origination at ang NAT ACL.',
      ],
      solution: [
        'R1 subinterfaces: .10 192.168.10.1, .20 192.168.20.1, .99 192.168.99.1 native; DHCP pools na STAFF at GUEST na naka-exclude ang mga gateway.',
        'OSPF area 0 sa 10.0.12.0/30 at 192.168.0.0/16, default-information originate na may ip route 0.0.0.0 0.0.0.0 203.0.113.1.',
        'PAT: ACL para sa 192.168.0.0/16, ip nat inside sa internal interfaces, outside sa WAN, overload.',
        'Guest ACL inbound sa .20: deny papunta sa 192.168.10.0, 192.168.30.0 at 192.168.99.0, permit ip any any.',
      ],
      breakIt: 'Ipabago sa iba ang isang setting (native VLAN, pagkakasunod ng ACL o NAT role) at hanapin ito gamit lang ang show commands.',
    },
    wrong: W(6, {
      0: { 1: 'Patitigilin nito ang hello sa lahat ng interface.', 2: 'Nagre-relay ng DHCP ang helper.', 3: 'Switch port command ito.' },
      1: { 1: 'Itinatali niyan ang VLAN 1.', 2: 'Kailangan ng subinterface ng encapsulation.', 3: 'Switch command iyan.' },
      2: { 1: 'Kailangan ang OSPF para sa routing.', 2: 'Hindi nagsasala ang NAT ACL.', 3: 'Karaniwang gumagamit ang PAT ng interface na may overload.' },
      3: { 1: 'Apektado niyan ang internet traffic ng lahat.', 2: 'Sinasala niyan ang staff, hindi guests.', 3: 'Ang VTY lines ay para lang sa management access.' },
    }),
  },
  'exam-readiness': {
    cards: [
      'Fundamentals 20, Access 20, Connectivity 25, Services 10, Security 15, Automation 10.',
      '120 minuto.',
      'Multiple choice, drag-and-drop at performance-based.',
      'Magaan na review at tulog; walang bagong topic.',
      '2 Pebrero 2027; i-verify sa opisyal na site.',
      'Alisin ang maling pagpipilian, piliin ang pinakamahusay at magpatuloy.',
    ],
    lab: {
      objective: 'Gayahin ang kondisyon ng exam gamit ang timed practice exam, suriin ang resulta at planuhin ang susunod na hakbang.',
      steps: [
        'Maghanda ng tahimik na lugar, tubig at scratch paper; patahimikin ang telepono.',
        'Kumuha ng timed practice exam sa app nang walang notes.',
        'Itala ang score at breakdown ayon sa domain.',
        'Suriin ang bawat maling sagot at itala kung bakit mali.',
        'Piliin ang tatlong pinakamahinang lesson at ulitin ang mga lab nito.',
        'Kunin muli ang weak-topic exam at ihambing.',
      ],
      checklist: [
        'Natapos ang buong timed exam',
        'Naitala ang domain breakdown',
        'Nasuri ang mga maling sagot',
        'Naulit ang mga mahinang lab',
      ],
      hints: [
        'Gamitin ang weak-topic exam pagkatapos ng unang mock.',
        'Isulat muna mula sa memorya ang numbers sheet mo.',
      ],
      solution: [
        'Ang magandang resulta ay may pare-parehong score sa mga domain, walang hindi nasagot at mas mabilis na subnetting.',
        'Inaayos ang mahihinang domain gamit ang lessons at labs, hindi lang pagbabasa.',
        'Ulitin hanggang maging matatag ang pag-unlad.',
      ],
      breakIt: 'Kumuha ng mock habang may istorbo at ihambing ang score para makita kung bakit mahalaga ang kapaligiran.',
    },
    wrong: W(6, {
      0: { 0: 'Ang AD ay naghahambing lang ng magkaparehong prefix.', 2: 'Hindi nilo-load balance ang magkaibang prefix.', 3: 'Parehong tumutugma; panalo ang mas mahaba.' },
      1: { 1: 'Kasama sa 16 ang network at broadcast.', 2: 'Iyon ay /27.', 3: 'Iyon ay /29.' },
      2: { 1: 'Hinaharang ng Root Guard ang superior BPDU.', 2: 'Pinabibilis lang ng PortFast ang forwarding.', 3: 'Nililimitahan ng port security ang MAC address.' },
      3: { 0: 'Ang 3 ay Errors.', 2: 'Ang 5 ay Notifications.', 3: 'Ang 6 ay Informational.' },
    }),
  },
};

export const BATCH_N = { basic, extra };
