import type { Domain, DomainId } from '../types';

/**
 * Exam domains and weights for Cisco 200-301 CCNA v2.0 (first test date 3 February 2027).
 * Objective titles below are paraphrased from Cisco's published exam topics. Check the official page before a refresh.
 */
export const DOMAINS: Domain[] = [
  { id: 'D1', number: '1.0', name: 'Network Infrastructure and Connectivity', weight: 25 },
  { id: 'D2', number: '2.0', name: 'Switching and Network Access', weight: 25 },
  { id: 'D3', number: '3.0', name: 'IP Routing', weight: 20 },
  { id: 'D4', number: '4.0', name: 'Network Services and Security', weight: 20 },
  { id: 'D5', number: '5.0', name: 'AI, Network Operations and Management', weight: 10 },
];

export const domainById = (id: DomainId): Domain => DOMAINS.find((d) => d.id === id)!;

export const OBJECTIVES: Record<string, string> = {
  '1.1': 'Diagnose interface and cable issues (errors, duplex, speed, distance, signal levels, pinout, cable types)',
  '1.2': 'Describe hypervisors, virtual machines and containers',
  '1.3': 'Troubleshoot IPv4 addressing, assignment and subnetting (public and private)',
  '1.4': 'Troubleshoot IPv6 addressing, assignment and prefix sizing',
  '1.5': 'Describe wireless principles (bands, channels, RF, security, interference)',
  '1.6': 'Troubleshoot wired and wireless client connectivity',
  '1.7': 'Troubleshoot DHCPv4 client, server and relay on IOS',
  '2.1': 'Configure switch-to-switch and switch-to-router connectivity (L2/L3 interfaces, trunks, EtherChannel, SVI)',
  '2.2': 'Configure Layer 2 port attributes for edge hosts (VLAN, PoE, port channel, LACP)',
  '2.3': 'Validate network documentation with CDP and LLDP',
  '2.4': 'Troubleshoot Layer 2/3 connectivity with show commands, ping, traceroute and packet captures',
  '2.5': 'Configure Rapid PVST+ (roles, states, PortFast, root guard, loop guard, BPDU guard)',
  '3.1': 'Interpret a routing table to find the next hop',
  '3.2': 'Troubleshoot IPv4 and IPv6 static routing (default, network, host, floating)',
  '3.3': 'Configure single-area OSPFv2 and OSPFv3',
  '3.4': 'Interpret first-hop redundancy status (HSRP and VRRP)',
  '4.1': 'Configure local users and AAA client (TACACS+, RADIUS) for management',
  '4.2': 'Manage configuration and software files with SFTP/SCP',
  '4.3': 'Configure NAT/PAT on IOS XE routers',
  '4.4': 'Diagnose DNS record issues (A, AAAA, CNAME, MX, NS, PTR)',
  '4.5': 'Describe IPsec remote-access and site-to-site VPNs',
  '4.6': 'Configure IPv4 access control lists',
  '4.7': 'Configure Layer 2 security (DHCP snooping, DAI, storm control, RA guard, port security)',
  '5.1': 'Describe the role of agentic AI in network operations',
  '5.2': 'Select a generative AI prompt for network operations',
  '5.3': 'Describe network management approaches (device, cloud, controller, automation, IaC)',
  '5.4': 'Describe the function of SNMP',
  '5.5': 'Use Ansible to execute commands',
  '5.6': 'Interpret syslog messages, severity levels and facilities',
  BG: 'Background topic (not a listed v2.0 objective)',
};

export const objectiveLabel = (code: string): string => code === 'BG' ? OBJECTIVES.BG! : `${code} — ${OBJECTIVES[code] ?? 'Unknown objective'}`;
