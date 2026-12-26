export interface NavItem {
  id: string;
  label: string;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: number;
  delta: string;
  sparkline: number[];
  accent: string;
  source: string;
  falsePositiveCheck: string;
  escalationRule: string;
  slaTier: 'P1' | 'P2' | 'P3' | 'P4';
}

export interface ThreatNode {
  id: string;
  x: number;
  y: number;
  region: string;
  asn: string;
  vector: string;
  mitre: string;
  severity: 'High' | 'Medium' | 'Low';
  containment: string;
  kind: 'cyan' | 'green' | 'purple';
  primary?: boolean;
}

export interface AttackType {
  name: string;
  mitre: string;
  percent: number;
  color: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
  details?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  status: 'Completed' | 'In Progress';
  date: string;
  credentialCode: string;
  summary: string;
  topics: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  previewType: 'usb-monitor' | 'threat-intel' | 'soc-dashboard';
  role: string;
  timeline: string;
  status: string;
  repoUrl: string;
  liveUrl?: string;
  problemStatement: string;
  telemetrySources: string[];
  detectionLogic: string[];
  falsePositiveCheck: string;
  containmentArtifacts: string[];
  architecture: string;
}

export interface JourneyItem {
  id: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Ongoing';
  date: string;
  detail: string;
}

export interface AchievementItem {
  value: string;
  label: string;
}

/* ============================================================================
 * RECRUITER & DEPLOYMENT CONFIG — Update your live links here once before deploy
 * ----------------------------------------------------------------------------
 * - Place your final PDF resume at:  public/Mukkesh_Rao_SOC_Analyst_Resume.pdf
 * - Replace githubUrl / linkedinUrl with your exact live profile URLs
 * ============================================================================ */
export const PORTFOLIO_LINKS = {
  resumePdfPath: '/Mukkesh_Rao_SOC_Analyst_Resume.pdf',
  githubUrl: 'https://github.com/mukkeshrao',
  linkedinUrl: 'https://linkedin.com/in/mukkeshrao',
  email: 'themuvaren@gmail.com',
  phone: '+91 7418051269',
};

export const PROFILE = {
  name: 'Mukkesh Rao',
  fullName: 'Mukkesh Rao — B.Sc. Computer Science',
  studentId: '2024CAUCS152',
  rolePrefix: 'Aspiring',
  roleHighlight: 'SOC Analyst',
  role: 'Aspiring SOC Analyst',
  bio: 'Final-year B.Sc. Computer Science student passionate about Cybersecurity, Threat Detection, Incident Response and Blue Team Operations.',
  aboutSummary:
    "I'm a final-year B.Sc. Computer Science student with a strong interest in Cybersecurity and SOC operations. I enjoy analyzing security events, investigating alerts and building practical solutions to strengthen security.",
  extendedBio:
    'I am a final-year B.Sc. Computer Science undergraduate in Tamil Nadu focused on Tier-1 SOC triage, defensive security engineering, and reliable incident documentation. My workflow blends disciplined log investigation, lab-based threat detection, and Linux host hardening to cut alert fatigue and accelerate containment.',
  availability: 'Available for Opportunities',
  location: 'Tamil Nadu, India',
  email: PORTFOLIO_LINKS.email,
  phone: PORTFOLIO_LINKS.phone,
  githubUrl: PORTFOLIO_LINKS.githubUrl,
  linkedinUrl: PORTFOLIO_LINKS.linkedinUrl,
  resumePdfPath: PORTFOLIO_LINKS.resumePdfPath,
  education: 'B.Sc. Computer Science',
  college: 'KSR Arts and Science College, Tiruchengode',
  goal: 'SOC Analyst / Cybersecurity Professional',
  focus: 'Threat Detection, Incident Response, Log Analysis, Blue Team Operations',
};

export const BLUE_TEAM_PILLARS = [
  {
    title: 'Blue-Team Mindset & Triage',
    desc: 'Assume breach, verify telemetry across host and network sources, and document objective timelines before escalation.',
  },
  {
    title: 'Alert Fatigue Reduction',
    desc: 'Tune repetitive noisy rules, suppress known benign baselines with expiry dates, and prioritize correlated high-signal alerts.',
  },
  {
    title: 'Chain-of-Custody Basics',
    desc: 'Preserve volatile artifacts first, hash collected logs/PCAPs (SHA-256), and record timestamps in UTC for reproducible review.',
  },
  {
    title: 'Linux Host Hardening',
    desc: 'Enforce least-privilege sudoers, SSH key-only auth, firewall rules (ufw/nftables), and centralized journald/auditd forwarding.',
  },
  {
    title: 'Security Automation & Tooling',
    desc: 'Build lightweight Python, Flask, and web-based dashboards to automate IOC enrichment, risk scoring, and shift handoff notes.',
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const TYPEWRITER_SPECIALTIES = [
  'Threat Detection',
  'Incident Response',
  'Log Analysis',
  'Blue Team Operations',
];

export const HERO_STATUS_CHIPS = [
  { title: 'Cisco Certified', subtitle: '', tone: 'cyan' as const },
  { title: 'SOC Level 1', subtitle: 'In Progress', tone: 'yellow' as const },
  { title: 'Project Builder', subtitle: '3+ Projects', tone: 'green' as const },
];

export const SOC_KPIS: KpiMetric[] = [
  {
    id: 'threats',
    label: 'Threats Detected',
    value: 128,
    delta: '+23%',
    sparkline: [24, 38, 28, 52, 34, 62, 46, 58, 42, 74],
    accent: '#22c55e',
    source: 'ELK Auth/Proxy Correlation + Wazuh Rule Alerts',
    falsePositiveCheck: 'Cross-check source IP reputation, asset criticality, and parent-process lineage before marking True Positive.',
    escalationRule: 'Escalate immediately to Tier-2 / IR when lateral movement, C2 beacon, or privileged execution is confirmed.',
    slaTier: 'P1',
  },
  {
    id: 'incidents',
    label: 'Incidents Resolved',
    value: 42,
    delta: '+18%',
    sparkline: [18, 26, 22, 44, 32, 40, 28, 36, 42, 38],
    accent: '#22c55e',
    source: 'Closed Lab Case Tickets & Containment Checklists',
    falsePositiveCheck: 'Confirm host isolation cleared, IOC blocks propagated, and persistence checks returned clean before closure.',
    escalationRule: 'Attach UTC timeline, SHA-256 artifact hashes, and root-cause note to every resolved case.',
    slaTier: 'P2',
  },
  {
    id: 'alerts',
    label: 'Alerts Analyzed',
    value: 256,
    delta: '+31%',
    sparkline: [20, 34, 24, 48, 32, 54, 40, 62, 46, 78],
    accent: '#22c55e',
    source: 'SIEM Triage Queue (Splunk / Kibana / Sysmon)',
    falsePositiveCheck: 'Validate against scheduled cron jobs, vulnerability scanner IPs, and known software updater signatures.',
    escalationRule: 'Batch low-risk duplicates into tuning requests so analysts stay focused on P1/P2 anomalies.',
    slaTier: 'P3',
  },
  {
    id: 'systems',
    label: 'Systems Monitored',
    value: 18,
    delta: '+12%',
    sparkline: [32, 42, 36, 48, 52, 44, 58, 62, 56, 72],
    accent: '#22c55e',
    source: 'Ubuntu Linux & Windows Lab Endpoints (Beats/Wazuh Agents)',
    falsePositiveCheck: 'Verify agent heartbeat, NTP clock sync, and log ingestion lag before clearing missing-telemetry alerts.',
    escalationRule: 'Flag unmonitored or silent hosts > 15 min as telemetry-blind-spot tickets (P4/P3).',
    slaTier: 'P4',
  },
];

export const SLA_TIERS = [
  {
    tier: 'P1 — Critical',
    response: '≤ 15 min',
    triage: 'Immediate',
    escalation: 'Active ransomware, confirmed C2, privileged account compromise, or mass exfiltration.',
    tone: 'text-rose-400',
  },
  {
    tier: 'P2 — High',
    response: '≤ 30 min',
    triage: '≤ 1 hr',
    escalation: 'Successful phishing login, suspicious PowerShell/bash execution, or persistent EDR hit.',
    tone: 'text-amber-400',
  },
  {
    tier: 'P3 — Medium',
    response: '≤ 2 hrs',
    triage: '≤ 4 hrs',
    escalation: 'Repeated SSH brute-force attempts, USB allowlist drift, or port-scan bursts.',
    tone: 'text-[#18d2ff]',
  },
  {
    tier: 'P4 — Low',
    response: '≤ 8 hrs',
    triage: 'Next Shift',
    escalation: 'Informational recon noise, policy drift warning, or benign scanner false positive.',
    tone: 'text-slate-300',
  },
];

export const TRIAGE_CHECKLIST = {
  truePositive: [
    'Unapproved source IP, TOR exit, or newly registered domain hits critical asset.',
    'Anomalous parent-child process spawn (e.g., Office app launching PowerShell / bash).',
    'Correlated multi-stage activity: failed logins followed by sudden success + outbound spike.',
    'File hash or domain matches ≥ 2 independent threat feeds with active persistence.',
  ],
  falsePositive: [
    'Originates from an authorized vulnerability scanner, uptime probe, or scheduled cron job.',
    'Matches an approved software updater or signed administrative script in maintenance window.',
    'Single isolated event with valid user MFA confirmation and zero follow-on telemetry.',
    'Duplicate alert from already-documented benign baseline pending rule-tuning expiry.',
  ],
};

export const CONTAINMENT_ORDER = [
  'Verify scope & preserve volatile evidence (process list, active sockets, UTC log slice).',
  'Isolate impacted host or VLAN via EDR / firewall rule without powering off immediately.',
  'Revoke compromised credentials, active session tokens, and OAuth refresh grants.',
  'Block confirmed IOCs (IPs, domains, SHA-256 hashes) across proxy, DNS, and perimeter ACLs.',
  'Document UTC timeline, artifact hashes, and remediation verification for handoff.',
];

export const L2_ESCALATION_CRITERIA = [
  'Confirmed lateral movement (SMB/WinRM/SSH pivoting) or privilege escalation across hosts.',
  'Active C2 beaconing, web-shell deployment, ransomware note/mass file rename, or data exfiltration.',
  'Compromise involving Tier-0 identity, admin/root account, CI/CD secret, or production database.',
  'Repeat P2/P3 alerts bypassing initial containment or impacting > 3 endpoints simultaneously.',
];

export const THREAT_NODES: ThreatNode[] = [
  {
    id: 'us-east',
    x: 72,
    y: 48,
    region: 'United States (Virginia)',
    asn: 'AS14618 · Cloud Hosting',
    vector: 'Credential Stuffing / SSH Spray',
    mitre: 'T1110.004',
    severity: 'Medium',
    containment: 'Rate-limit /24 subnet via firewall & enforce Fail2ban + SSH key auth.',
    kind: 'cyan',
  },
  {
    id: 'br-south',
    x: 92,
    y: 100,
    region: 'Brazil (São Paulo)',
    asn: 'AS28573 · ISP Proxy Pool',
    vector: 'Phishing Redirector Click',
    mitre: 'T1566.002',
    severity: 'High',
    containment: 'Sinkhole destination domain in DNS proxy & reset impacted session tokens.',
    kind: 'cyan',
  },
  {
    id: 'eu-frankfurt',
    x: 178,
    y: 40,
    region: 'Germany (Frankfurt)',
    asn: 'AS24940 · Bulletproof VPS',
    vector: 'C2 HTTP Beaconing Probe',
    mitre: 'T1071.001',
    severity: 'High',
    containment: 'Isolate endpoint via EDR, capture volatile memory & block egress IP.',
    kind: 'green',
  },
  {
    id: 'af-west',
    x: 186,
    y: 86,
    region: 'Nigeria (Lagos)',
    asn: 'AS29465 · Mobile ASN',
    vector: 'Impossible Travel Sign-In',
    mitre: 'T1078',
    severity: 'Medium',
    containment: 'Revoke OAuth refresh token, enforce MFA step-up & verify user out-of-band.',
    kind: 'cyan',
  },
  {
    id: 'in-south',
    x: 248,
    y: 78,
    region: 'India (Tamil Nadu · SOC Hub)',
    asn: 'Lab Perimeter · Protected',
    vector: 'Centralized SIEM Collector',
    mitre: 'DEF-NODE',
    severity: 'Low',
    containment: 'Active monitoring nominal — all Beats/Wazuh forwarders synchronized.',
    kind: 'green',
    primary: true,
  },
  {
    id: 'jp-east',
    x: 294,
    y: 50,
    region: 'Japan (Tokyo)',
    asn: 'AS45102 · Edge Scanner',
    vector: 'SYN Port & Service Discovery',
    mitre: 'T1046',
    severity: 'Low',
    containment: 'Log telemetry for correlation; drop unsolicited ingress on perimeter ACL.',
    kind: 'cyan',
  },
  {
    id: 'au-east',
    x: 304,
    y: 112,
    region: 'Australia (Sydney)',
    asn: 'AS13335 · CDN Edge Relay',
    vector: 'Malicious Macro Delivery Check',
    mitre: 'T1204.002',
    severity: 'Medium',
    containment: 'Quarantine attachment in mail gateway & detonate hash in sandbox.',
    kind: 'cyan',
  },
  {
    id: 'eu-west',
    x: 162,
    y: 66,
    region: 'Spain (Madrid)',
    asn: 'AS3352 · Broadband ASN',
    vector: 'Web Fuzzing / SQLi Probe',
    mitre: 'T1190',
    severity: 'Medium',
    containment: 'Apply WAF signature block, inspect nginx access logs & verify parameterized queries.',
    kind: 'purple',
  },
];

export const ATTACK_TYPES: AttackType[] = [
  { name: 'Malware', mitre: 'T1059 / T1204', percent: 42, color: '#18d2ff' },
  { name: 'Phishing', mitre: 'T1566', percent: 28, color: '#18d2ff' },
  { name: 'Brute Force', mitre: 'T1110', percent: 18, color: '#18d2ff' },
  { name: 'Other', mitre: 'T1046 / T1595', percent: 12, color: '#18d2ff' },
];

export const SKILL_ARTIFACTS: Record<string, string> = {
  'Threat Detection': 'Built multi-event correlation rules mapping SSH sprays & process spawns to MITRE ATT&CK.',
  'Incident Response': 'Drafted Tier-1 containment checklists: isolate host, revoke tokens, hash artifacts, brief stakeholders.',
  'Log Analysis': 'Normalized /var/log/auth.log, syslog, and Windows Security 4624/4625/4688 event timelines.',
  'Threat Intelligence': 'Performed IOC enrichment (IP/hash/domain) via MISP and reputation feeds before escalation.',
  'Digital Forensics': 'Preserved PCAP captures and USB event artifacts with UTC timestamps and SHA-256 checksums.',
  Wireshark: 'Carved suspicious HTTP/DNS streams and inspected TLS SNI / beacon intervals in lab PCAPs.',
  Nmap: 'Ran authorized service/version scans (-sV -sC) to verify exposed attack surface after hardening.',
  'Burp Suite': 'Intercepted HTTP requests to validate auth tokens, input sanitization, and OWASP basics.',
  Splunk: 'Wrote SPL triage queries using stats, timechart, and rex to surface brute-force bursts.',
  Wazuh: 'Configured endpoint agents, file-integrity alerts, and active-response tuning on Ubuntu labs.',
  'ELK Stack': 'Built Logstash grok pipelines feeding Elasticsearch indices and Kibana severity dashboards.',
  'Ubuntu Linux': 'Hardened SSH, audited systemd/journald units, managed sudoers permissions and ufw rules.',
  Windows: 'Reviewed Event Viewer (Security/PowerShell) and Sysmon Event IDs 1, 3, 7, and 11.',
  Python: 'Automated log parsing, regex IOC extraction, feed aggregation, and USB risk scoring scripts.',
  SQL: 'Wrote parameterized PostgreSQL/SQLite queries for forensic timeline filtering and case storage.',
  Bash: 'Created quick triage scripts bundling ss, ps, lastlog, cron, and auth.log summaries.',
  JavaScript: 'Developed responsive SOC dashboards, live filter UIs, and Chart.js risk visualizations.',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Security',
    items: [
      'Threat Detection',
      'Incident Response',
      'Log Analysis',
      'Threat Intelligence',
      'Digital Forensics',
    ],
    details: 'Alert triage, IOC enrichment, timeline reconstruction, and MITRE ATT&CK mapping.',
  },
  {
    category: 'Tools',
    items: ['Wireshark', 'Nmap', 'Burp Suite', 'Splunk', 'Wazuh', 'ELK Stack'],
    details: 'Packet capture analysis, host/port discovery, SIEM querying, and endpoint monitoring.',
  },
  {
    category: 'Operating Systems',
    items: ['Ubuntu Linux', 'Windows'],
    details: 'Linux systemd/journald auditing, bash permissions, Windows Event Logs, and Sysmon basics.',
  },
  {
    category: 'Programming',
    items: ['Python', 'SQL', 'Bash', 'JavaScript'],
    details: 'Log parsing automation, detection utility scripts, queries, and interactive dashboards.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-cyber',
    title: 'Cisco Introduction to Cybersecurity',
    shortTitle: 'Cisco Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    status: 'Completed',
    date: 'Jan 2026',
    credentialCode: 'CISCO-CS-2026',
    summary:
      'Foundational defensive security credential covering the CIA triad, enterprise attack surfaces, malware behavior, and security governance basics.',
    topics: ['CIA Triad', 'Attack Surfaces', 'Governance Basics', 'Network Defense'],
  },
  {
    id: 'networking-fundamentals',
    title: 'Networking Fundamentals',
    shortTitle: 'Networking Fundamentals',
    issuer: 'Self-Paced Lab Track',
    status: 'In Progress',
    date: 'Ongoing',
    credentialCode: 'NET-FUND-TRACK',
    summary:
      'Deepening OSI/TCP-IP packet literacy, subnetting, DNS/HTTP/TLS inspection, routing tables, and perimeter firewall ACL troubleshooting.',
    topics: ['TCP/IP & OSI', 'Subnetting', 'DNS / HTTP / TLS', 'Firewall ACLs'],
  },
  {
    id: 'thm-soc1',
    title: 'TryHackMe SOC Level 1',
    shortTitle: 'TryHackMe SOC Level 1',
    issuer: 'TryHackMe',
    status: 'In Progress',
    date: 'Ongoing',
    credentialCode: 'THM-SOCL1-TRACK',
    summary:
      'Practical Tier-1 analyst track centered on phishing header/payload analysis, SIEM queries, IDS/EDR alert triage, and structured incident reporting.',
    topics: ['Phishing Analysis', 'SIEM Queries', 'IDS / EDR Triage', 'Incident Reporting'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'careerforge',
    title: 'CareerForge Platform',
    summary:
      'Security-minded student career platform designed with role-based access controls, parameterized queries, and audit-ready activity logs.',
    tags: ['React', 'Python', 'SQL', 'RBAC'],
    previewType: 'threat-intel',
    role: 'Developer & AppSec Builder',
    timeline: '2025 — 2026',
    status: 'Completed',
    repoUrl: `${PORTFOLIO_LINKS.githubUrl}/careerforge-platform`,
    problemStatement:
      'Student career and placement portals frequently ship with weak authentication checks, missing input validation, and no structured audit trails for account changes.',
    telemetrySources: [
      'Application authentication logs (failed sign-ins, password resets, token refresh events)',
      'HTTP access logs capturing route status codes, user-agents, and rate-limit hits',
      'Database audit records for profile edits, resume uploads, and role assignments',
    ],
    detectionLogic: [
      'Enforces parameterized SQL queries and strict server-side schema checks to prevent injection.',
      'Flags repeated failed auth attempts (T1110) and sudden privilege/role parameter tampering.',
      'Sanitizes uploaded file extensions, MIME types, and size bounds before storage.',
    ],
    falsePositiveCheck:
      'Cross-check burst 401/403 events against legitimate client token-expiry refreshes and shared campus NAT IPs before rate-limiting or blocking.',
    containmentArtifacts: [
      'Centralized request/auth audit log view for rapid suspicious-session review.',
      'Automated session revocation and account lockout guidance on credential stuffing bursts.',
      'OWASP-aligned deployment checklist covering headers, CORS, and secret hygiene.',
    ],
    architecture: 'React UI → REST API (RBAC + Validation) → Parameterized SQL → Audit Logs',
  },
  {
    id: 'usb-monitor',
    title: 'Adaptive USB Behavioral & Insider Risk Monitor',
    summary:
      'Smart USB monitoring and insider risk detection system with behavioral scoring, VID/PID allowlisting, and forensic logging.',
    tags: ['Python', 'Flask', 'SQLite', 'JavaScript', 'Chart.js'],
    previewType: 'usb-monitor',
    role: 'Security Engineering Developer',
    timeline: '2025 — 2026',
    status: 'Completed',
    repoUrl: `${PORTFOLIO_LINKS.githubUrl}/usb-insider-risk-monitor`,
    problemStatement:
      'Unmonitored removable media introduces both malware drop-in and silent data-exfiltration risks that static binary blocklists frequently miss.',
    telemetrySources: [
      'Endpoint USB insertion/unmount events with VID/PID & serial metadata',
      'Transfer volume deltas, session duration, and off-hours access timestamps',
      'SQLite historical per-device trust baseline & allowlist state',
    ],
    detectionLogic: [
      'Compares connected VID/PID tuples against approved hardware allowlist to flag instant drift.',
      'Scores anomalous mount bursts and unusual transfer volumes using adaptive weighted thresholds.',
      'Escalates risk tier (Low/Medium/High) when unapproved device + off-hours burst correlate.',
    ],
    falsePositiveCheck:
      'Verify whether the device belongs to a scheduled IT backup drive, lab imaging kit, or newly approved peripheral ticket before isolating the port.',
    containmentArtifacts: [
      'Real-time Chart.js analyst console highlighting sudden endpoint risk spikes.',
      'Structured forensic event export with UTC timestamps for incident ticket attachment.',
      'Recommended action playbook: notify asset owner, revoke USB mount, inspect copied file hashes.',
    ],
    architecture: 'Python USB Watcher → VID/PID & Drift Engine → Flask + SQLite → Chart.js Console',
  },
  {
    id: 'soc-dashboard',
    title: 'SOC Monitoring Dashboard',
    summary:
      'Real-time SOC lab dashboard for monitoring alerts, normalized security events, and endpoint health with severity views.',
    tags: ['Elastic Stack', 'Kibana', 'Logstash', 'Tailwind CSS'],
    previewType: 'soc-dashboard',
    role: 'SOC Lab Engineer',
    timeline: '2026',
    status: 'Completed',
    repoUrl: `${PORTFOLIO_LINKS.githubUrl}/soc-monitoring-dashboard`,
    problemStatement:
      'Raw Linux auth, proxy, and firewall logs are noisy and fragmented, slowing Tier-1 alert triage and hiding multi-stage brute-force or recon patterns.',
    telemetrySources: [
      'Ubuntu /var/log/auth.log & SSH daemon authentication events',
      'Simulated perimeter firewall DROP/ACCEPT & NAT translation logs',
      'HTTP proxy access logs tracking user-agents, status codes & outbound URIs',
    ],
    detectionLogic: [
      'Logstash grok filters normalize timestamps (UTC), source IPs, ports, and usernames into ECS-like fields.',
      'Correlation views tag repeated failed logins (T1110), port scans (T1046), and suspicious payloads (T1059).',
      'Severity queues separate high-signal P1/P2 alerts from repetitive P4 informational noise.',
    ],
    falsePositiveCheck:
      'Exclude authorized lab vulnerability scanners, NTP/health-check bots, and scheduled patching traffic using time-bounded allowlist filters.',
    containmentArtifacts: [
      'Analyst containment checklists embedded alongside each MITRE ATT&CK alert category.',
      'Kibana visualization boards for rapid spike inspection and shift-handoff summaries.',
      'Reusable firewall blocklist and log-query templates for repeatable triage.',
    ],
    architecture: 'Auth/Proxy/Firewall Logs → Logstash Grok → Elasticsearch → Kibana & Triage UI',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'cisco-intro',
    title: 'Cisco Introduction to Cybersecurity',
    status: 'Completed',
    date: 'Jan 2026',
    detail: 'Completed Cisco foundational credential covering CIA triad, attack surfaces, threat actors, and security governance basics.',
  },
  {
    id: 'linux-learning',
    title: 'Linux Learning',
    status: 'Completed',
    date: 'Completed',
    detail: 'Built practical Ubuntu Linux CLI proficiency: permissions, systemd/journald auditing, SSH hardening, and firewall CLI.',
  },
  {
    id: 'networking-fundamentals',
    title: 'Networking Fundamentals',
    status: 'In Progress',
    date: 'Current',
    detail: 'Strengthening TCP/IP packet flow analysis, subnetting, DNS/HTTP/TLS inspection, and firewall ACL troubleshooting.',
  },
  {
    id: 'thm-labs',
    title: 'TryHackMe Labs',
    status: 'In Progress',
    date: 'Current',
    detail: 'Hands-on defensive labs covering phishing analysis, SIEM queries, IDS/EDR triage, and incident reporting.',
  },
  {
    id: 'soc-prep',
    title: 'SOC Analyst Preparation',
    status: 'Ongoing',
    date: '2026 Goal',
    detail: 'Practicing timed P1–P4 triage drills, PCAP stream carving, false-positive tuning, and concise escalation write-ups.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { value: '03', label: 'Projects Completed' },
  { value: '25+', label: 'Labs Completed' },
  { value: '01', label: 'Certifications Earned' },
  { value: '120+', label: 'Learning Hours' },
];
