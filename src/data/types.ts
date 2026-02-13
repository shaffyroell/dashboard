export type ProspectStatus = 'New' | 'Contacted' | 'Engaged' | 'Qualified' | 'Converted' | 'Lost';
export type OutreachChannel = 'Email' | 'LinkedIn' | 'Phone' | 'Twitter';
export type ActivityType = 'Email Sent' | 'Email Opened' | 'Email Replied' | 'LinkedIn Message' | 'LinkedIn Connect' | 'Call Made' | 'Meeting Booked';
export type DealStage = 'Discovery' | 'Demo Scheduled' | 'Proposal Sent' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
export type SequenceStatus = 'Active' | 'Paused' | 'Completed' | 'Draft';
export type Priority = 'High' | 'Medium' | 'Low';

export interface Prospect {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  linkedIn: string;
  status: ProspectStatus;
  priority: Priority;
  source: string;
  owner: string;
  lastContacted: string;
  nextFollowUp: string;
  notes: string;
  sequence: string;
  sequenceStep: number;
  tags: string[];
}

export interface Activity {
  id: string;
  prospectId: string;
  prospectName: string;
  company: string;
  type: ActivityType;
  channel: OutreachChannel;
  subject: string;
  date: string;
  owner: string;
  outcome: string;
}

export interface Deal {
  id: string;
  name: string;
  company: string;
  contactName: string;
  value: number;
  stage: DealStage;
  probability: number;
  owner: string;
  createdDate: string;
  expectedClose: string;
  lastActivity: string;
  notes: string;
}

export interface Sequence {
  id: string;
  name: string;
  status: SequenceStatus;
  steps: number;
  enrolled: number;
  completed: number;
  replyRate: number;
  meetingRate: number;
  owner: string;
  channel: OutreachChannel;
  lastUpdated: string;
}

export interface KPIData {
  label: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
}
