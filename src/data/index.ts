import type { Flashcard, Lab, Lesson, ModuleOutline, Question } from '../types';
import { CURRICULUM, allModules } from './curriculum';
import { applyTaglish } from './taglish';
import { applyRemember } from './remember';
import { applyV2 } from './v2map';
import { V2_BUNDLES } from './v2lessons';
import * as whatIsANetwork from './lessons/what-is-a-network';
import * as networkDevices from './lessons/network-devices';
import * as lanVsWan from './lessons/lan-vs-wan';
import * as osiModel from './lessons/osi-model';
import * as tcpipModel from './lessons/tcpip-model';
import * as ethernet from './lessons/ethernet';
import * as macAddresses from './lessons/mac-addresses';
import * as switchMacLearning from './lessons/switch-mac-learning';
import * as binaryBasics from './lessons/binary-basics';
import * as ipv4Fundamentals from './lessons/ipv4-fundamentals';
import * as iosFundamentals from './lessons/ios-fundamentals';
import * as cablingPhysical from './lessons/cabling-physical';
import * as subnettingFromZero from './lessons/subnetting-from-zero';
import * as vlsm from './lessons/vlsm';
import * as stpDeepDive from './lessons/stp-deep-dive';
import * as vlanTrunkDeepDive from './lessons/vlan-trunk-deep-dive';
import * as ospfDeepDive from './lessons/ospf-deep-dive';
import * as aclDeepDive from './lessons/acl-deep-dive';
import * as natDeepDive from './lessons/nat-deep-dive';
import * as ipv6Configuration from './lessons/ipv6-configuration';
import * as ipv6StaticRouting from './lessons/ipv6-static-routing';
import * as wirelessArchitectures from './lessons/wireless-architectures';
import * as networkAutomation from './lessons/network-automation';
import * as controllerSdn from './lessons/controller-sdn';
import * as restApis from './lessons/rest-apis';
import * as jsonData from './lessons/json-data';
import * as ansibleTerraform from './lessons/ansible-terraform';
import * as aiMlNetworkOps from './lessons/ai-ml-network-ops';
import * as securityPrograms from './lessons/security-programs';
import * as aclPlacement from './lessons/acl-placement';
import * as virtualizationClientIp from './lessons/virtualization-client-ip';
import * as dhcpDnsDeepDive from './lessons/dhcp-dns-deep-dive';
import * as l2SecurityDeepDive from './lessons/l2-security-deep-dive';
import * as etherchannelDeepDive from './lessons/etherchannel-deep-dive';
import * as hsrpDeepDive from './lessons/hsrp-deep-dive';
import * as mgmtProtocolsDeepDive from './lessons/mgmt-protocols-deep-dive';
import * as wlcGuiConfig from './lessons/wlc-gui-config';
import * as networkArchitectures from './lessons/network-architectures';
import * as networkComponentsDeepDive from './lessons/network-components-deep-dive';
import * as deviceManagementAccess from './lessons/device-management-access';
import * as longestPrefixMatch from './lessons/longest-prefix-match';
import * as basicSwitchConfig from './lessons/basic-switch-config';
import * as troubleshootingMethod from './lessons/troubleshooting-method';
import * as troubleshootingScenarios from './lessons/troubleshooting-scenarios';
import * as packetTracerBootcamp from './lessons/packet-tracer-bootcamp';
import * as vlanLab from './lessons/vlan-lab';
import * as capstonePacificTech from './lessons/capstone-pacific-tech';
import * as examReadiness from './lessons/exam-readiness';
import * as subnettingDeepDive from './lessons/subnetting-deep-dive';
import * as ipv6Fundamentals from './lessons/ipv6-fundamentals';
import * as ipv6AddressTypes from './lessons/ipv6-address-types';
import * as vlans from './lessons/vlans';
import * as trunking from './lessons/trunking';
import * as interVlanRouting from './lessons/inter-vlan-routing';
import * as whyStp from './lessons/why-stp';
import * as stpFundamentals from './lessons/stp-fundamentals';
import * as rapidPvst from './lessons/rapid-pvst';
import * as stpProtection from './lessons/stp-protection';
import * as etherchannel from './lessons/etherchannel';
import * as cdpLldp from './lessons/cdp-lldp';
import * as dhcpFundamentals from './lessons/dhcp-fundamentals';
import * as dhcpServerRelay from './lessons/dhcp-server-relay';
import * as dns from './lessons/dns';
import * as natFundamentals from './lessons/nat-fundamentals';
import * as natStaticDynamic from './lessons/nat-static-dynamic';
import * as patOverload from './lessons/pat-overload';
import * as ntp from './lessons/ntp';
import * as snmp from './lessons/snmp';
import * as syslog from './lessons/syslog';
import * as ssh from './lessons/ssh';
import * as tftpFtp from './lessons/tftp-ftp';
import * as securityConcepts from './lessons/security-concepts';
import * as commonThreats from './lessons/common-threats';
import * as deviceHardening from './lessons/device-hardening';
import * as aclFundamentals from './lessons/acl-fundamentals';
import * as standardAcls from './lessons/standard-acls';
import * as extendedAcls from './lessons/extended-acls';
import * as portSecurity from './lessons/port-security';
import * as dhcpSnooping from './lessons/dhcp-snooping';
import * as dai from './lessons/dai';
import * as aaa from './lessons/aaa';
import * as vpnArchitecture from './lessons/vpn-architecture';
import * as routerForwarding from './lessons/router-forwarding';
import * as routingTable from './lessons/routing-table';
import * as staticRoutes from './lessons/static-routes';
import * as defaultRoutes from './lessons/default-routes';
import * as dynamicRouting from './lessons/dynamic-routing';
import * as ospfFundamentals from './lessons/ospf-fundamentals';
import * as ospfConfig from './lessons/ospf-config';
import * as ospfNeighbors from './lessons/ospf-neighbors';
import * as ospfDrBdr from './lessons/ospf-dr-bdr';
import * as fhrp from './lessons/fhrp';
import * as qos from './lessons/qos';
import * as wirelessFundamentals from './lessons/wireless-fundamentals';
import * as wirelessSecurity from './lessons/wireless-security';

interface LessonBundle {
  lesson: Lesson;
  questions: Question[];
  flashcards: Flashcard[];
  lab: Lab;
}

const BUNDLES: LessonBundle[] = [
  whatIsANetwork, networkDevices, lanVsWan, osiModel, tcpipModel, ethernet, macAddresses, switchMacLearning, binaryBasics, ipv4Fundamentals,
  iosFundamentals, cablingPhysical, subnettingFromZero, subnettingDeepDive, vlsm, ipv6Fundamentals, ipv6AddressTypes,
  vlans, trunking, interVlanRouting, whyStp, stpFundamentals, rapidPvst, stpProtection,
  etherchannel, cdpLldp, dhcpFundamentals, dhcpServerRelay,
  dns, natFundamentals, natStaticDynamic, patOverload,
  ntp, snmp, syslog, ssh,
  tftpFtp, securityConcepts, commonThreats,
  deviceHardening, aclFundamentals, standardAcls, extendedAcls,
  portSecurity, dhcpSnooping, dai, aaa,
  vpnArchitecture,
  routerForwarding, routingTable, staticRoutes, defaultRoutes,
  dynamicRouting, ospfFundamentals, ospfConfig,
  ospfNeighbors, ospfDrBdr, fhrp, qos, wirelessFundamentals, wirelessSecurity,
  stpDeepDive, vlanTrunkDeepDive, ospfDeepDive, aclDeepDive, natDeepDive,
  ipv6Configuration, ipv6StaticRouting, wirelessArchitectures, networkAutomation, controllerSdn, restApis, jsonData, ansibleTerraform, aiMlNetworkOps, securityPrograms, aclPlacement, virtualizationClientIp,
  dhcpDnsDeepDive, l2SecurityDeepDive, etherchannelDeepDive, hsrpDeepDive, mgmtProtocolsDeepDive, wlcGuiConfig,
  networkArchitectures, networkComponentsDeepDive, deviceManagementAccess,
  longestPrefixMatch, basicSwitchConfig, troubleshootingMethod, troubleshootingScenarios,
  packetTracerBootcamp, vlanLab, capstonePacificTech, examReadiness,
  ...V2_BUNDLES,
];

const ALL_QUESTIONS = BUNDLES.flatMap((b) => b.questions);
const ALL_CARDS = BUNDLES.flatMap((b) => b.flashcards);
for (const b of BUNDLES) {
  applyTaglish(b.lesson, ALL_QUESTIONS, ALL_CARDS, b.lab);
  applyRemember(b.lesson);
}
// The new lessons are already tagged with v2.0 codes; everything older is re-tagged.
for (const b of BUNDLES) if (!(V2_BUNDLES as LessonBundle[]).includes(b)) applyV2(b.lesson, b.questions, b.flashcards);

const byId = new Map(BUNDLES.map((b) => [b.lesson.id, b.lesson]));

/** Lessons in curriculum order (the order the learner should study them). */
export const LESSONS: Lesson[] = CURRICULUM.flatMap((p) => p.modules.flatMap((m) => m.lessonIds))
  .map((id) => byId.get(id))
  .filter((l): l is Lesson => l !== undefined);

export const QUESTIONS: Question[] = BUNDLES.flatMap((b) => b.questions);
export const FLASHCARDS: Flashcard[] = BUNDLES.flatMap((b) => b.flashcards);
export const LABS: Lab[] = BUNDLES.map((b) => b.lab);

export const lessonById = (id: string): Lesson | undefined => byId.get(id);
export const labById = (id: string): Lab | undefined => LABS.find((l) => l.id === id);
export const labForLesson = (lessonId: string): Lab | undefined => LABS.find((l) => l.lessonId === lessonId);
export const questionsForLesson = (lessonId: string): Question[] => QUESTIONS.filter((q) => q.lessonIds.includes(lessonId));
export const flashcardsForLesson = (lessonId: string): Flashcard[] => FLASHCARDS.filter((f) => f.lessonId === lessonId);
export const questionById = (id: string): Question | undefined => QUESTIONS.find((q) => q.id === id);

export const lessonIndex = (id: string): number => LESSONS.findIndex((l) => l.id === id);
export const previousLesson = (id: string): Lesson | undefined => LESSONS[lessonIndex(id) - 1];
export const nextLesson = (id: string): Lesson | undefined => LESSONS[lessonIndex(id) + 1];
export const moduleOfLesson = (lessonId: string): ModuleOutline | undefined => allModules().find((m) => m.lessonIds.includes(lessonId));

export const totalMinutes = (): number => LESSONS.reduce((sum, l) => sum + l.estimatedMinutes, 0);
