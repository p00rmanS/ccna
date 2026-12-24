# CCNA 200-301 v2.0 coverage

Generated from the lesson data. Objective wording is paraphrased from Cisco’s published v2.0 exam topics (first test date 3 February 2027); verify on the official page.
Older lessons were written against v1.1 and are re-tagged in `src/data/v2map.ts`. A lesson listed here touches the objective; it does not guarantee exam depth, so do the labs.

## 1.0 Network Infrastructure and Connectivity (25%)

| Objective | Topic | Quiz questions | Lessons |
|---|---|---|---|
| 1.1 | Diagnose interface and cable issues (errors, duplex, speed, distance, signal levels, pinout, cable types) | 13 | Ethernet Fundamentals; Cabling and Physical Interfaces |
| 1.2 | Describe hypervisors, virtual machines and containers | 3 | Virtualization and Verifying Client IP Settings |
| 1.3 | Troubleshoot IPv4 addressing, assignment and subnetting (public and private) | 64 | Packet Tracer Bootcamp: Your First Lab Environment; Cisco IOS Fundamentals; Binary Basics; IPv4 Fundamentals; Subnetting From Zero; Subnetting Deep Dive: The Magic Number Method; VLSM: Right-Sizing Your Subnets |
| 1.4 | Troubleshoot IPv6 addressing, assignment and prefix sizing | 26 | IPv6 Fundamentals; IPv6 Address Types; IPv6 Configuration: Addresses, SLAAC and Verification |
| 1.5 | Describe wireless principles (bands, channels, RF, security, interference) | 18 | Wireless Fundamentals: SSID, BSSID, Channels and Bands; Wireless Security: WPA2, WPA3, PSK and 802.1X |
| 1.6 | Troubleshoot wired and wireless client connectivity | 18 | Packet Tracer Bootcamp: Your First Lab Environment; IPv4 Fundamentals; IPv6 Fundamentals; Virtualization and Verifying Client IP Settings; WLC GUI Walkthrough: Creating a WLAN with WPA2-PSK; Troubleshooting Method: Layers, the Ping Ladder and the Show-Command Toolbox; Troubleshooting Scenarios: Six Faults You Will See in the Exam |
| 1.7 | Troubleshoot DHCPv4 client, server and relay on IOS | 24 | DHCP Fundamentals: DORA, Leases and Options; DHCP Server and Relay on a Cisco Router; DHCP and DNS Deep Dive: Leases, Relay and Name Resolution; Troubleshooting Scenarios: Six Faults You Will See in the Exam; Capstone: Build the Pacific Tech Solutions Network |

## 2.0 Switching and Network Access (25%)

| Objective | Topic | Quiz questions | Lessons |
|---|---|---|---|
| 2.1 | Configure switch-to-switch and switch-to-router connectivity (L2/L3 interfaces, trunks, EtherChannel, SVI) | 34 | VLAN Lab: Prove Separation, Trunk Across Switches and Route Between VLANs; Trunking and 802.1Q; VLAN and Trunk Deep Dive: Build It, Break It, Fix It; Inter-VLAN Routing; EtherChannel: LACP, PAgP and Static Bundles; EtherChannel Deep Dive: LACP, PAgP, Load Balancing and Troubleshooting; Layer 3 Interfaces: Routed Ports, SVIs and L3 EtherChannel |
| 2.2 | Configure Layer 2 port attributes for edge hosts (VLAN, PoE, port channel, LACP) | 56 | Network Devices; Network Components Deep Dive: Switches, Firewalls, IPS, Controllers and PoE; Basic Switch Configuration: Passwords, Management IP and Verification; VLAN Fundamentals; VLAN Lab: Prove Separation, Trunk Across Switches and Route Between VLANs; VLAN and Trunk Deep Dive: Build It, Break It, Fix It; Inter-VLAN Routing; Wireless Architectures: Autonomous, Lightweight, CAPWAP and the WLC; Troubleshooting Scenarios: Six Faults You Will See in the Exam; Capstone: Build the Pacific Tech Solutions Network |
| 2.3 | Validate network documentation with CDP and LLDP | 9 | CDP and LLDP: Layer 2 Neighbour Discovery |
| 2.4 | Troubleshoot Layer 2/3 connectivity with show commands, ping, traceroute and packet captures | 39 | The OSI Model; Ethernet Fundamentals; MAC Addresses; How a Switch Learns MAC Addresses; Troubleshooting Method: Layers, the Ping Ladder and the Show-Command Toolbox; Reading the Evidence: Extended Ping, Packet Captures, Logs and FHRP Status |
| 2.5 | Configure Rapid PVST+ (roles, states, PortFast, root guard, loop guard, BPDU guard) | 53 | Why Spanning Tree Exists; STP Fundamentals: Root Bridge and Port Roles; STP Deep Dive: Predict Every Election and Port Role; Rapid PVST+: Faster Convergence; STP Protection: PortFast, BPDU Guard, Root Guard, Loop Guard |

## 3.0 IP Routing (20%)

| Objective | Topic | Quiz questions | Lessons |
|---|---|---|---|
| 3.1 | Interpret a routing table to find the next hop | 33 | What a Router Actually Does: The Forwarding Decision; The Routing Table: Codes, Metric, Administrative Distance and Longest Prefix Match; Longest Prefix Match: Pick the Route Like a Router; Dynamic Routing: Why Routers Learn Routes Automatically |
| 3.2 | Troubleshoot IPv4 and IPv6 static routing (default, network, host, floating) | 24 | IPv4 Static Routes: Next Hop, Exit Interface and Floating Routes; Default Routes: The Gateway of Last Resort; IPv6 Static and Floating Static Routing |
| 3.3 | Configure single-area OSPFv2 and OSPFv3 | 51 | Dynamic Routing: Why Routers Learn Routes Automatically; OSPF Fundamentals: Router ID, Hello, LSDB, SPF and Cost; Single-Area OSPF Configuration and Verification; OSPF Deep Dive: Cost, Path Choice and Tuning; OSPFv3: Single-Area OSPF for IPv6; OSPF Neighbour Relationships: Why Adjacencies Fail; OSPF DR and BDR: Elections on Multi-Access Networks; Troubleshooting Scenarios: Six Faults You Will See in the Exam; Capstone: Build the Pacific Tech Solutions Network |
| 3.4 | Interpret first-hop redundancy status (HSRP and VRRP) | 17 | First-Hop Redundancy: HSRP, VRRP and GLBP; HSRP Deep Dive: Configuration, Priority, Preempt and Load Sharing; Reading the Evidence: Extended Ping, Packet Captures, Logs and FHRP Status |

## 4.0 Network Services and Security (20%)

| Objective | Topic | Quiz questions | Lessons |
|---|---|---|---|
| 4.1 | Configure local users and AAA client (TACACS+, RADIUS) for management | 41 | Cisco IOS Fundamentals; Basic Switch Configuration: Passwords, Management IP and Verification; Wireless Architectures: Autonomous, Lightweight, CAPWAP and the WLC; Device Management Access: Console, Telnet, SSH, HTTP(S), AAA and Cloud Managed; SSH: Secure Remote Access to Cisco Devices; Device Hardening: Passwords, Banners and Unused Ports; AAA: Authentication, Authorization and Accounting; Configure AAA: TACACS+ and RADIUS Client with Local Fallback |
| 4.2 | Manage configuration and software files with SFTP/SCP | 13 | TFTP and FTP: Moving Files to and from Devices; Managing Files with SCP and SFTP |
| 4.3 | Configure NAT/PAT on IOS XE routers | 32 | NAT Fundamentals: Private Addresses and the Four Address Terms; Static and Dynamic NAT; PAT (NAT Overload): Many Hosts, One Address; NAT Deep Dive: Four Addresses, Port Forwarding and Troubleshooting; Troubleshooting Scenarios: Six Faults You Will See in the Exam; Capstone: Build the Pacific Tech Solutions Network |
| 4.4 | Diagnose DNS record issues (A, AAAA, CNAME, MX, NS, PTR) | 10 | DHCP and DNS Deep Dive: Leases, Relay and Name Resolution; DNS: Turning Names into IP Addresses |
| 4.5 | Describe IPsec remote-access and site-to-site VPNs | 9 | VPN and Security Architecture: IPsec, Firewalls and IPS |
| 4.6 | Configure IPv4 access control lists | 41 | ACL Fundamentals: How a Router Permits and Denies Traffic; Standard ACLs: Filtering by Source Address; Extended and Named ACLs: Protocol, Ports and Placement; ACL Deep Dive: Wildcards, Placement and Editing; ACL Placement and Troubleshooting: Where, Which Direction, Why; Troubleshooting Scenarios: Six Faults You Will See in the Exam; Capstone: Build the Pacific Tech Solutions Network |
| 4.7 | Configure Layer 2 security (DHCP snooping, DAI, storm control, RA guard, port security) | 38 | Port Security: Controlling Which Devices Can Use a Switch Port; DHCP Snooping: Trusted and Untrusted Ports; Layer 2 Security Deep Dive: Port Security, DHCP Snooping and DAI Together; Dynamic ARP Inspection: Stopping ARP Spoofing; Storm Control and IPv6 RA Guard |

## 5.0 AI, Network Operations and Management (10%)

| Objective | Topic | Quiz questions | Lessons |
|---|---|---|---|
| 5.1 | Describe the role of agentic AI in network operations | 8 | AI and Machine Learning in Network Operations; Agentic AI and Prompts for Network Operations |
| 5.2 | Select a generative AI prompt for network operations | 3 | Agentic AI and Prompts for Network Operations |
| 5.3 | Describe network management approaches (device, cloud, controller, automation, IaC) | 12 | Why Network Automation? Traditional vs Automated Management; Controller-Based Networking and SDN: Planes, APIs, Underlay and Overlay |
| 5.4 | Describe the function of SNMP | 13 | SNMP: Monitoring Devices from One Place; Network Management Deep Dive: NTP, SNMP and Syslog Working Together |
| 5.5 | Use Ansible to execute commands | 11 | Ansible and Terraform: Configuration Management and Infrastructure as Code; Running Commands with Ansible |
| 5.6 | Interpret syslog messages, severity levels and facilities | 11 | Syslog: Reading and Collecting Device Logs; Network Management Deep Dive: NTP, SNMP and Syslog Working Together |

## Background lessons (12)

No listed v2.0 objective; their questions are left out of practice exams.

- What Is a Network?
- LAN vs WAN
- Network Architectures: Two-Tier, Three-Tier, Spine-Leaf, WAN, SOHO and Cloud
- The TCP/IP Model, TCP and UDP
- NTP: Keeping Every Device on the Same Clock
- QoS: Classification, Marking, Queuing, Policing and Shaping
- Security Concepts: Threats, Vulnerabilities, Exploits and Mitigation
- Common Threats: Malware, Phishing, MITM, DoS and Spoofing
- Security Programs and Password Policy: Awareness, MFA and Access Control
- REST APIs: Verbs, CRUD, Status Codes and Authentication
- JSON, XML and YAML: Reading Data Formats
- Exam Readiness: Seven-Day Review, Time Management and Exam Day

Total lessons: 103.
