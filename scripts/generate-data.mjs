// scripts/generate-data.mjs
// Run with: node scripts/generate-data.mjs

import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ─── Configuration ────────────────────────────────────────────────────────────

const START_DATE = new Date('2024-11-01T00:00:00Z');
const END_DATE   = new Date('2025-05-11T23:59:59Z');
const TOTAL      = 250;

const SLA_HOURS = {
  'P1 - Critical': 4,
  'P2 - High':     8,
  'P3 - Medium':   24,
  'P4 - Low':      72,
};

const PRIORITY_WEIGHTS = [
  { value: 'P1 - Critical', weight: 4  },
  { value: 'P2 - High',     weight: 18 },
  { value: 'P3 - Medium',   weight: 52 },
  { value: 'P4 - Low',      weight: 26 },
];

const CATEGORY_WEIGHTS = [
  { value: 'Software',       weight: 30 },
  { value: 'Hardware',       weight: 20 },
  { value: 'Network',        weight: 15 },
  { value: 'Access / Auth',  weight: 15 },
  { value: 'Email',          weight: 10 },
  { value: 'Security',       weight: 5  },
  { value: 'Infrastructure', weight: 5  },
];

const TEAMS_BY_CATEGORY = {
  'Software':       ['Service Desk', 'Desktop Support'],
  'Hardware':       ['Desktop Support', 'Service Desk'],
  'Network':        ['Network Ops', 'Infrastructure'],
  'Access / Auth':  ['IAM', 'Service Desk'],
  'Email':          ['Service Desk', 'Desktop Support'],
  'Security':       ['Security Ops'],
  'Infrastructure': ['Infrastructure', 'Network Ops'],
};

const ESCALATION_TEAM = {
  'Software':       'Desktop Support',
  'Hardware':       'Desktop Support',
  'Network':        'Network Ops',
  'Access / Auth':  'IAM',
  'Email':          'Desktop Support',
  'Security':       'Security Ops',
  'Infrastructure': 'Infrastructure',
};

const ASSIGNEES = {
  'Service Desk':    ['M. Torres', 'J. Patel', 'L. Kim', 'A. Russo', 'C. Park'],
  'Desktop Support': ['D. Smith', 'R. Oliveira', 'N. Brooks'],
  'Network Ops':     ['F. Chen', 'P. Nakamura', 'S. Mehta'],
  'IAM':             ['E. Williams', 'G. Santos', 'H. Reed'],
  'Security Ops':    ['I. Yamamoto', 'J. Kovacs'],
  'Infrastructure':  ['B. Mueller', 'K. Petrov'],
};

const REPORTERS = [
  'N. Johnson', 'O. Brown', 'P. Davis', 'Q. Wilson', 'R. Taylor',
  'S. Anderson', 'T. Thomas', 'U. Jackson', 'V. White', 'W. Harris',
  'X. Martin', 'Y. Garcia', 'Z. Martinez', 'A. Robinson', 'B. Clark',
  'C. Lewis', 'D. Lee', 'E. Walker', 'F. Hall', 'G. Allen',
];

const TITLES = {
  'Software': [
    'Adobe Acrobat crashes on PDF export',
    'Microsoft Teams audio not working after update',
    'Excel formula errors on shared workbook',
    'Outlook calendar sync not updating',
    'VPN client fails to connect on Windows 11',
    'Chrome extensions causing browser slowdown',
    'SAP GUI login timeout issue',
    'Zoom screen share unavailable on Mac',
    'Office 365 license activation error',
    'AutoCAD crashes on file open',
    'Slack notifications not appearing on desktop',
    'Power BI report fails to refresh data source',
    'Antivirus blocking legitimate build pipeline tool',
    'Python virtual environment misconfiguration',
    'ERP system performance degradation during peak hours',
    'Teams meeting recording not available after 24h',
    'SharePoint file sync conflict causing data loss risk',
    'Outlook search indexing returning empty results',
    'Windows Update blocking scheduled deployment',
    'Application crashing with unhandled exception on launch',
  ],
  'Hardware': [
    'Laptop keyboard keys not responding intermittently',
    'Monitor flickering at random intervals — 3rd floor',
    'Docking station not detecting external displays',
    'Network printer offline — unable to print from floor 2',
    'USB hub not recognized after Windows update',
    'Laptop battery draining to 0% within 2 hours',
    'Workstation fan making loud grinding noise',
    'Barcode scanner not reading codes in warehouse',
    'Projector HDMI input not working in conference room B',
    'Desktop PC not booting after power outage',
    'Webcam not detected in device manager after reinstall',
    'Headset microphone not recognized by Teams or Zoom',
    'Network cable connection dropping every 20–30 minutes',
    'SSD performance degradation — user reports slow boot',
    'Keyboard repeat rate misconfigured after AD profile sync',
    'Touchpad disabled after driver update on ThinkPad',
    'Second monitor not detected after docking station swap',
    'Laptop overheating under normal workload',
    'Power adapter not charging — hardware fault suspected',
    'Desk phone not receiving inbound calls',
  ],
  'Network': [
    'Office Wi-Fi intermittent disconnects — 3rd floor east wing',
    'Slow internet speeds reported across finance department',
    'VPN split-tunneling not routing traffic as configured',
    'Network printer unreachable from finance subnet',
    'DNS resolution failures for internal hostnames',
    'File server access latency increased to 8–10 seconds',
    'Remote access via RDP timing out after 5 minutes',
    'Switch port down — user access blocked at desk 4B-12',
    'Bandwidth throttling affecting video conferencing quality',
    'VLAN misconfiguration after scheduled network maintenance',
    'Firewall blocking approved application on port 8443',
    'Network drive disconnecting on resume from sleep mode',
    'Packet loss detected on ISP uplink — 3–4% loss rate',
    'Internal DNS server not responding from guest VLAN',
    'QoS policy not prioritizing VoIP traffic correctly',
  ],
  'Access / Auth': [
    'User locked out after 5 failed login attempts',
    'Active Directory account expired — contractor renewal missed',
    'MFA token not syncing with authenticator app',
    'New hire account not provisioned by start date',
    'User cannot access SharePoint project site collection',
    'Password reset not working via self-service portal',
    'SSH key not authorized on development server',
    'Role permissions not updated after department transfer',
    'Service account password expired — dependent service down',
    'VPN certificate expired for remote user',
    'LDAP group sync delay causing intermittent access issues',
    'Single Sign-On failing for CRM application',
    'Admin rights not revoked for terminated employee',
    'Distribution group membership update not reflected',
    'Guest Wi-Fi access not provisioned for vendor visit',
  ],
  'Email': [
    'Outbound emails going to recipient spam folder',
    'Outlook unable to connect to Exchange — Autodiscover failing',
    'Distribution list members not receiving broadcast messages',
    'Email attachments blocked by DLP policy — false positive',
    'Shared mailbox permissions not working for delegate',
    'Email signature not displaying correctly on mobile',
    'Phishing email bypassed spam filter — reported by user',
    'Mailbox quota exceeded — user cannot send or receive',
    'Auto-reply not configured for departing employee',
    'Calendar invite not delivered to external recipients',
    'Email rules not executing in correct order',
    'Delayed email delivery — messages queued for 2+ hours',
  ],
  'Security': [
    'Suspicious login attempt from unrecognized IP address',
    'Ransomware-like behavior flagged by endpoint protection',
    'USB device policy exception request — business justification required',
    'Credential stuffing attempt detected on customer portal',
    'TLS certificate expired on internal API gateway',
    'Employee reported possible phishing link interaction',
    'Audit log gap detected — 6-hour window missing entries',
    'Privileged account used outside business hours — review required',
    'Malware sample quarantined — root cause investigation needed',
    'Port scan detected from internal segment — unusual source',
  ],
  'Infrastructure': [
    'Server disk usage above 90% threshold — immediate action needed',
    'Backup job failed — storage target unreachable for 48h',
    'VM snapshot accumulation causing datastore performance issues',
    'Application server memory leak — gradual degradation detected',
    'Database replication lag increasing — secondary 45min behind',
    'Load balancer health check failing for one of three nodes',
    'SSL certificate renewal required for production service',
    'High CPU alert on file server — sustained above 85%',
    'NFS mount point unavailable after ESXi host reboot',
    'Scheduled task not executing on Windows Server 2019',
  ],
};

// ─── Utility Functions ────────────────────────────────────────────────────────

function rand() { return Math.random(); }

function pick(arr) {
  return arr[Math.floor(rand() * arr.length)];
}

function weightedPick(items) {
  const total = items.reduce((s, i) => s + i.weight, 0);
  let r = rand() * total;
  for (const item of items) {
    r -= item.weight;
    if (r <= 0) return item.value;
  }
  return items[items.length - 1].value;
}

function randomDate(start, end) {
  return new Date(start.getTime() + rand() * (end.getTime() - start.getTime()));
}

function addHours(date, hours) {
  return new Date(date.getTime() + hours * 3600 * 1000);
}

// ─── Generation ───────────────────────────────────────────────────────────────

const tickets = [];

for (let i = 1; i <= TOTAL; i++) {
  const category = weightedPick(CATEGORY_WEIGHTS);
  const priority = weightedPick(PRIORITY_WEIGHTS);
  const slaTarget = SLA_HOURS[priority];

  // Team: escalate P1/P2 to specialist team
  const team = (priority === 'P1 - Critical' || priority === 'P2 - High')
    ? ESCALATION_TEAM[category]
    : pick(TEAMS_BY_CATEGORY[category]);

  const assignee = pick(ASSIGNEES[team] ?? ['Unassigned']);
  const reporter = pick(REPORTERS);
  const title    = pick(TITLES[category]);

  const createdAt = randomDate(START_DATE, END_DATE);
  const ageDays   = (END_DATE.getTime() - createdAt.getTime()) / 86_400_000;

  // Determine realistic status based on ticket age
  let status;
  let resolvedAt = null;
  let resolutionTime = null;
  let reopened = false;

  if (ageDays < 2) {
    status = rand() < 0.65 ? 'Open' : 'In Progress';
  } else if (ageDays < 7) {
    const r = rand();
    if      (r < 0.12) status = 'Open';
    else if (r < 0.28) status = 'In Progress';
    else if (r < 0.70) status = 'Resolved';
    else if (r < 0.88) status = 'Closed';
    else               { status = 'Reopened'; reopened = true; }
  } else {
    const r = rand();
    if      (r < 0.04) status = 'Open';       // aged backlog items
    else if (r < 0.09) status = 'In Progress';
    else if (r < 0.48) status = 'Resolved';
    else if (r < 0.90) status = 'Closed';
    else               { status = 'Reopened'; reopened = true; }
  }

  // P1 tickets should almost always be resolved (business reality)
  if (priority === 'P1 - Critical' && (status === 'Open' || status === 'In Progress')) {
    if (ageDays > 3) status = rand() < 0.7 ? 'Resolved' : 'Closed';
  }

  // Resolution time: varies around SLA target
  if (status === 'Resolved' || status === 'Closed') {
    // Skewed distribution: most resolve within SLA, some breach
    // Breach probability: P1=15%, P2=20%, P3=22%, P4=18%
    const breachProb = { 'P1 - Critical': 0.15, 'P2 - High': 0.20, 'P3 - Medium': 0.22, 'P4 - Low': 0.18 };
    const willBreach = rand() < (breachProb[priority] ?? 0.20);

    if (willBreach) {
      resolutionTime = Math.round(slaTarget * (1.1 + rand() * 2.5));
    } else {
      resolutionTime = Math.round(slaTarget * (0.2 + rand() * 0.85));
    }
    resolvedAt = addHours(createdAt, resolutionTime).toISOString();
  }

  const slaBreached = resolutionTime !== null ? resolutionTime > slaTarget : false;

  const paddedId = String(i).padStart(5, '0');
  const year = createdAt.getFullYear();

  tickets.push({
    id:             `INC-${year}-${paddedId}`,
    title,
    category,
    priority,
    status,
    team,
    assignee,
    reporter,
    createdAt:      createdAt.toISOString(),
    updatedAt:      resolvedAt ?? createdAt.toISOString(),
    resolvedAt,
    slaTarget,
    resolutionTime,
    slaBreached,
    reopened,
  });
}

// Sort by createdAt descending (newest first)
tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

// Write output
const outDir = join(__dirname, '..', 'public', 'data');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'tickets.json'), JSON.stringify(tickets, null, 2));

console.log(`✓ Generated ${tickets.length} tickets → public/data/tickets.json`);

// Print quick summary
const byStatus = tickets.reduce((acc, t) => { acc[t.status] = (acc[t.status] ?? 0) + 1; return acc; }, {});
const breached = tickets.filter(t => t.slaBreached).length;
console.log('Status breakdown:', byStatus);
console.log(`SLA breach rate: ${((breached / tickets.length) * 100).toFixed(1)}%`);
