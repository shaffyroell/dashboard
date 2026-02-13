import type { Prospect, Activity, Deal, Sequence } from './types';

export const prospects: Prospect[] = [
  { id: 'p1', name: 'Sarah Chen', email: 'sarah.chen@techcorp.io', company: 'TechCorp', title: 'VP of Engineering', linkedIn: 'linkedin.com/in/sarachen', status: 'Engaged', priority: 'High', source: 'LinkedIn', owner: 'Alex M.', lastContacted: '2026-02-10', nextFollowUp: '2026-02-14', notes: 'Interested in enterprise plan, asked for case study', sequence: 'Enterprise Cold Outreach', sequenceStep: 3, tags: ['Enterprise', 'Tech'] },
  { id: 'p2', name: 'James Rodriguez', email: 'j.rodriguez@scaleup.com', company: 'ScaleUp Inc', title: 'Head of Sales', linkedIn: 'linkedin.com/in/jrodriguez', status: 'Qualified', priority: 'High', source: 'Referral', owner: 'Alex M.', lastContacted: '2026-02-11', nextFollowUp: '2026-02-13', notes: 'Referred by Mark at DataFlow. Ready for demo.', sequence: 'Warm Intro Sequence', sequenceStep: 2, tags: ['Mid-Market', 'Sales'] },
  { id: 'p3', name: 'Emily Watson', email: 'ewatson@cloudnine.co', company: 'CloudNine', title: 'CTO', linkedIn: 'linkedin.com/in/emilywatson', status: 'Contacted', priority: 'Medium', source: 'Website', owner: 'Jordan K.', lastContacted: '2026-02-09', nextFollowUp: '2026-02-15', notes: 'Downloaded whitepaper, opened 2 emails', sequence: 'Inbound Follow-Up', sequenceStep: 2, tags: ['SaaS', 'Tech'] },
  { id: 'p4', name: 'Michael Park', email: 'mpark@innovate.ai', company: 'Innovate AI', title: 'CEO', linkedIn: 'linkedin.com/in/michaelpark', status: 'New', priority: 'High', source: 'Conference', owner: 'Jordan K.', lastContacted: '', nextFollowUp: '2026-02-13', notes: 'Met at SaaStr, expressed strong interest', sequence: 'Conference Follow-Up', sequenceStep: 1, tags: ['AI/ML', 'Startup'] },
  { id: 'p5', name: 'Lisa Thompson', email: 'lthompson@megacorp.com', company: 'MegaCorp', title: 'Director of Operations', linkedIn: 'linkedin.com/in/lisathompson', status: 'Engaged', priority: 'Medium', source: 'LinkedIn', owner: 'Alex M.', lastContacted: '2026-02-08', nextFollowUp: '2026-02-14', notes: 'Positive call, wants to include team in next demo', sequence: 'Enterprise Cold Outreach', sequenceStep: 4, tags: ['Enterprise', 'Ops'] },
  { id: 'p6', name: 'David Kim', email: 'dkim@rapidgrow.io', company: 'RapidGrow', title: 'VP of Marketing', linkedIn: 'linkedin.com/in/davidkim', status: 'Contacted', priority: 'Low', source: 'Website', owner: 'Sam L.', lastContacted: '2026-02-07', nextFollowUp: '2026-02-16', notes: 'Opened first email, no reply yet', sequence: 'Inbound Follow-Up', sequenceStep: 1, tags: ['Marketing', 'Mid-Market'] },
  { id: 'p7', name: 'Rachel Adams', email: 'radams@fintech.pro', company: 'FinTech Pro', title: 'Head of Product', linkedIn: 'linkedin.com/in/racheladams', status: 'Converted', priority: 'High', source: 'Referral', owner: 'Alex M.', lastContacted: '2026-02-12', nextFollowUp: '', notes: 'Signed annual contract', sequence: 'Warm Intro Sequence', sequenceStep: 5, tags: ['FinTech', 'Product'] },
  { id: 'p8', name: 'Tom Harris', email: 'tharris@datadrive.com', company: 'DataDrive', title: 'CRO', linkedIn: 'linkedin.com/in/tomharris', status: 'Lost', priority: 'Medium', source: 'LinkedIn', owner: 'Jordan K.', lastContacted: '2026-01-28', nextFollowUp: '', notes: 'Chose competitor - Outreach.io', sequence: 'Enterprise Cold Outreach', sequenceStep: 3, tags: ['Enterprise', 'Sales'] },
  { id: 'p9', name: 'Anna Martinez', email: 'amartinez@growthlab.co', company: 'GrowthLab', title: 'Founder', linkedIn: 'linkedin.com/in/annamartinez', status: 'New', priority: 'Medium', source: 'Twitter', owner: 'Sam L.', lastContacted: '', nextFollowUp: '2026-02-14', notes: 'Engaged with our tweet thread on outbound strategies', sequence: 'Social Warm-Up', sequenceStep: 1, tags: ['Startup', 'Growth'] },
  { id: 'p10', name: 'Chris Lee', email: 'clee@enterprise.io', company: 'Enterprise.io', title: 'SVP Sales', linkedIn: 'linkedin.com/in/chrislee', status: 'Engaged', priority: 'High', source: 'Conference', owner: 'Alex M.', lastContacted: '2026-02-11', nextFollowUp: '2026-02-13', notes: 'Demo completed, preparing proposal for 50-seat license', sequence: 'Conference Follow-Up', sequenceStep: 4, tags: ['Enterprise', 'Sales'] },
  { id: 'p11', name: 'Maria Santos', email: 'msantos@nextera.com', company: 'NextEra', title: 'VP Revenue', linkedIn: 'linkedin.com/in/mariasantos', status: 'Contacted', priority: 'High', source: 'LinkedIn', owner: 'Jordan K.', lastContacted: '2026-02-10', nextFollowUp: '2026-02-15', notes: 'Replied asking for more info on integrations', sequence: 'Enterprise Cold Outreach', sequenceStep: 2, tags: ['Enterprise', 'Revenue'] },
  { id: 'p12', name: 'Kevin Brown', email: 'kbrown@startupx.co', company: 'StartupX', title: 'Co-Founder', linkedIn: 'linkedin.com/in/kevinbrown', status: 'Qualified', priority: 'Medium', source: 'Website', owner: 'Sam L.', lastContacted: '2026-02-09', nextFollowUp: '2026-02-13', notes: 'Booked demo for team of 10', sequence: 'Inbound Follow-Up', sequenceStep: 3, tags: ['Startup', 'Tech'] },
];

export const activities: Activity[] = [
  { id: 'a1', prospectId: 'p1', prospectName: 'Sarah Chen', company: 'TechCorp', type: 'Email Sent', channel: 'Email', subject: 'Case study: How TechCorp-like companies save 40% on outreach', date: '2026-02-10T09:30:00', owner: 'Alex M.', outcome: 'Opened' },
  { id: 'a2', prospectId: 'p2', prospectName: 'James Rodriguez', company: 'ScaleUp Inc', type: 'Meeting Booked', channel: 'Email', subject: 'Demo scheduled for Feb 14', date: '2026-02-11T14:00:00', owner: 'Alex M.', outcome: 'Confirmed' },
  { id: 'a3', prospectId: 'p3', prospectName: 'Emily Watson', company: 'CloudNine', type: 'Email Opened', channel: 'Email', subject: 'Re: Scaling your outreach engine', date: '2026-02-09T11:15:00', owner: 'Jordan K.', outcome: 'No Reply' },
  { id: 'a4', prospectId: 'p4', prospectName: 'Michael Park', company: 'Innovate AI', type: 'LinkedIn Connect', channel: 'LinkedIn', subject: 'Connection request sent', date: '2026-02-12T08:00:00', owner: 'Jordan K.', outcome: 'Pending' },
  { id: 'a5', prospectId: 'p5', prospectName: 'Lisa Thompson', company: 'MegaCorp', type: 'Call Made', channel: 'Phone', subject: 'Discovery call - 25 min', date: '2026-02-08T15:30:00', owner: 'Alex M.', outcome: 'Positive' },
  { id: 'a6', prospectId: 'p10', prospectName: 'Chris Lee', company: 'Enterprise.io', type: 'Email Replied', channel: 'Email', subject: 'Re: Proposal details for 50-seat license', date: '2026-02-11T10:45:00', owner: 'Alex M.', outcome: 'Interested' },
  { id: 'a7', prospectId: 'p7', prospectName: 'Rachel Adams', company: 'FinTech Pro', type: 'Meeting Booked', channel: 'Email', subject: 'Contract signing call', date: '2026-02-12T16:00:00', owner: 'Alex M.', outcome: 'Closed Won' },
  { id: 'a8', prospectId: 'p11', prospectName: 'Maria Santos', company: 'NextEra', type: 'Email Replied', channel: 'Email', subject: 'Re: Integration capabilities overview', date: '2026-02-10T13:20:00', owner: 'Jordan K.', outcome: 'Needs Info' },
  { id: 'a9', prospectId: 'p6', prospectName: 'David Kim', company: 'RapidGrow', type: 'Email Sent', channel: 'Email', subject: 'How top marketing teams automate outreach', date: '2026-02-07T10:00:00', owner: 'Sam L.', outcome: 'Opened' },
  { id: 'a10', prospectId: 'p9', prospectName: 'Anna Martinez', company: 'GrowthLab', type: 'LinkedIn Message', channel: 'LinkedIn', subject: 'Great thread on outbound - would love to connect', date: '2026-02-12T09:00:00', owner: 'Sam L.', outcome: 'Pending' },
  { id: 'a11', prospectId: 'p12', prospectName: 'Kevin Brown', company: 'StartupX', type: 'Meeting Booked', channel: 'Email', subject: 'Product demo - Team of 10', date: '2026-02-09T11:00:00', owner: 'Sam L.', outcome: 'Confirmed' },
  { id: 'a12', prospectId: 'p1', prospectName: 'Sarah Chen', company: 'TechCorp', type: 'Email Replied', channel: 'Email', subject: 'Re: Case study follow-up', date: '2026-02-11T08:30:00', owner: 'Alex M.', outcome: 'Interested' },
  { id: 'a13', prospectId: 'p8', prospectName: 'Tom Harris', company: 'DataDrive', type: 'Email Sent', channel: 'Email', subject: 'Checking in - any updates?', date: '2026-01-28T09:00:00', owner: 'Jordan K.', outcome: 'No Reply' },
  { id: 'a14', prospectId: 'p5', prospectName: 'Lisa Thompson', company: 'MegaCorp', type: 'Email Sent', channel: 'Email', subject: 'Team demo follow-up + next steps', date: '2026-02-10T14:00:00', owner: 'Alex M.', outcome: 'Opened' },
  { id: 'a15', prospectId: 'p10', prospectName: 'Chris Lee', company: 'Enterprise.io', type: 'Call Made', channel: 'Phone', subject: 'Proposal walkthrough - 40 min', date: '2026-02-12T11:00:00', owner: 'Alex M.', outcome: 'Positive' },
];

export const deals: Deal[] = [
  { id: 'd1', name: 'TechCorp Enterprise License', company: 'TechCorp', contactName: 'Sarah Chen', value: 120000, stage: 'Proposal Sent', probability: 60, owner: 'Alex M.', createdDate: '2026-01-15', expectedClose: '2026-03-01', lastActivity: '2026-02-11', notes: 'Waiting on case study review' },
  { id: 'd2', name: 'ScaleUp Sales Suite', company: 'ScaleUp Inc', contactName: 'James Rodriguez', value: 48000, stage: 'Demo Scheduled', probability: 40, owner: 'Alex M.', createdDate: '2026-02-01', expectedClose: '2026-03-15', lastActivity: '2026-02-11', notes: 'Demo on Feb 14' },
  { id: 'd3', name: 'Enterprise.io Platform Deal', company: 'Enterprise.io', contactName: 'Chris Lee', value: 250000, stage: 'Negotiation', probability: 75, owner: 'Alex M.', createdDate: '2026-01-05', expectedClose: '2026-02-28', lastActivity: '2026-02-12', notes: '50-seat license, final pricing discussion' },
  { id: 'd4', name: 'FinTech Pro Annual', company: 'FinTech Pro', contactName: 'Rachel Adams', value: 36000, stage: 'Closed Won', probability: 100, owner: 'Alex M.', createdDate: '2026-01-20', expectedClose: '2026-02-12', lastActivity: '2026-02-12', notes: 'Signed annual contract' },
  { id: 'd5', name: 'MegaCorp Team Plan', company: 'MegaCorp', contactName: 'Lisa Thompson', value: 85000, stage: 'Discovery', probability: 25, owner: 'Alex M.', createdDate: '2026-02-08', expectedClose: '2026-04-01', lastActivity: '2026-02-10', notes: 'Early stage, needs team buy-in' },
  { id: 'd6', name: 'NextEra Integration Package', company: 'NextEra', contactName: 'Maria Santos', value: 65000, stage: 'Discovery', probability: 20, owner: 'Jordan K.', createdDate: '2026-02-10', expectedClose: '2026-04-15', lastActivity: '2026-02-10', notes: 'Interested in API integrations' },
  { id: 'd7', name: 'StartupX Growth Plan', company: 'StartupX', contactName: 'Kevin Brown', value: 18000, stage: 'Demo Scheduled', probability: 35, owner: 'Sam L.', createdDate: '2026-02-05', expectedClose: '2026-03-20', lastActivity: '2026-02-09', notes: 'Small team, high growth potential' },
  { id: 'd8', name: 'DataDrive Sales Automation', company: 'DataDrive', contactName: 'Tom Harris', value: 72000, stage: 'Closed Lost', probability: 0, owner: 'Jordan K.', createdDate: '2025-12-10', expectedClose: '2026-02-01', lastActivity: '2026-01-28', notes: 'Chose Outreach.io' },
];

export const sequences: Sequence[] = [
  { id: 's1', name: 'Enterprise Cold Outreach', status: 'Active', steps: 6, enrolled: 45, completed: 18, replyRate: 24, meetingRate: 8, owner: 'Alex M.', channel: 'Email', lastUpdated: '2026-02-12' },
  { id: 's2', name: 'Warm Intro Sequence', status: 'Active', steps: 4, enrolled: 22, completed: 14, replyRate: 42, meetingRate: 18, owner: 'Alex M.', channel: 'Email', lastUpdated: '2026-02-11' },
  { id: 's3', name: 'Inbound Follow-Up', status: 'Active', steps: 5, enrolled: 67, completed: 41, replyRate: 35, meetingRate: 12, owner: 'Jordan K.', channel: 'Email', lastUpdated: '2026-02-12' },
  { id: 's4', name: 'Conference Follow-Up', status: 'Active', steps: 4, enrolled: 30, completed: 12, replyRate: 38, meetingRate: 15, owner: 'Jordan K.', channel: 'Email', lastUpdated: '2026-02-10' },
  { id: 's5', name: 'Social Warm-Up', status: 'Active', steps: 3, enrolled: 15, completed: 5, replyRate: 28, meetingRate: 6, owner: 'Sam L.', channel: 'LinkedIn', lastUpdated: '2026-02-12' },
  { id: 's6', name: 'Re-Engagement Campaign', status: 'Paused', steps: 4, enrolled: 38, completed: 38, replyRate: 12, meetingRate: 3, owner: 'Sam L.', channel: 'Email', lastUpdated: '2026-02-01' },
  { id: 's7', name: 'Product Launch Outreach', status: 'Draft', steps: 5, enrolled: 0, completed: 0, replyRate: 0, meetingRate: 0, owner: 'Alex M.', channel: 'Email', lastUpdated: '2026-02-08' },
];

export const weeklyActivityData = [
  { week: 'Jan 13', emailsSent: 85, replies: 18, meetings: 5, connections: 12 },
  { week: 'Jan 20', emailsSent: 102, replies: 24, meetings: 7, connections: 15 },
  { week: 'Jan 27', emailsSent: 95, replies: 21, meetings: 6, connections: 18 },
  { week: 'Feb 3', emailsSent: 118, replies: 32, meetings: 9, connections: 20 },
  { week: 'Feb 10', emailsSent: 134, replies: 38, meetings: 11, connections: 22 },
];

export const channelPerformance = [
  { channel: 'Email', sent: 534, opened: 312, replied: 133, meetings: 38, openRate: 58, replyRate: 25 },
  { channel: 'LinkedIn', sent: 87, opened: 0, replied: 28, meetings: 8, openRate: 0, replyRate: 32 },
  { channel: 'Phone', sent: 45, opened: 0, replied: 0, meetings: 12, openRate: 0, replyRate: 0 },
  { channel: 'Twitter', sent: 23, opened: 0, replied: 8, meetings: 2, openRate: 0, replyRate: 35 },
];

export const pipelineByStage = [
  { stage: 'Discovery', count: 2, value: 150000 },
  { stage: 'Demo Scheduled', count: 2, value: 66000 },
  { stage: 'Proposal Sent', count: 1, value: 120000 },
  { stage: 'Negotiation', count: 1, value: 250000 },
  { stage: 'Closed Won', count: 1, value: 36000 },
  { stage: 'Closed Lost', count: 1, value: 72000 },
];

export const ownerStats = [
  { owner: 'Alex M.', prospects: 5, activitiesThisWeek: 8, meetings: 4, pipeline: 539000, conversionRate: 20 },
  { owner: 'Jordan K.', prospects: 4, activitiesThisWeek: 5, meetings: 2, pipeline: 65000, conversionRate: 12 },
  { owner: 'Sam L.', prospects: 3, activitiesThisWeek: 4, meetings: 1, pipeline: 18000, conversionRate: 8 },
];
