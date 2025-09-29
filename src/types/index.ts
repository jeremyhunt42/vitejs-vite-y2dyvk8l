export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company: string;
  position: string;
  type: 'investor' | 'prospect' | 'consultant' | 'service_provider';
  status: 'active' | 'inactive' | 'prospect';
  aum?: number;
  investmentPreferences?: string[];
  lastContact?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Fund {
  id: string;
  name: string;
  strategy: string;
  aum: number;
  vintage: number;
  status: 'fundraising' | 'investing' | 'harvesting' | 'closed';
  targetSize: number;
  minimumInvestment: number;
  managementFee: number;
  carriedInterest: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Investment {
  id: string;
  contactId: string;
  fundId: string;
  amount: number;
  commitmentDate: Date;
  status: 'committed' | 'called' | 'distributed' | 'written_off';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  contactId: string;
  type: 'call' | 'email' | 'meeting' | 'note' | 'document';
  subject: string;
  description?: string;
  date: Date;
  outcome?: string;
  followUpDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Pipeline {
  id: string;
  contactId: string;
  fundId: string;
  stage: 'committed' | 'finish_line' | 'ongoing_diligence' | 'office_visit' | 'open_dialogue_active' | 'open_dialogue' | 'initial_meeting' | 'prospecting' | 'pass';
  probability: number;
  expectedAmount: number;
  expectedCloseDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  product: string;
  oppName: string;
  investor: string;
  representative: string;
  weightedEst: number;
  primaryContact: string;
  nextSteps?: string;
  primaryLocationCountry: string;
  investorType: string;
  primaryLocationState?: string;
  backstopId?: string;
  backstopPartyId?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'analyst';
  createdAt: Date;
}

export interface Organization {
  id: string;
  name: string;
  type: 'pension' | 'endowment' | 'family_office' | 'insurance' | 'consultant';
  aum: number;
  headquarters: string;
  website: string;
  description: string;
  employees: Employee[];
  consultantRelationships?: ConsultantRelationship[];
  clientRelationships?: ConsultantRelationship[];
  openOpportunities: number;
  totalOpportunityValue: number;
  lastMeeting: Date;
  nextMeeting: Date;
  status: 'active' | 'inactive' | 'prospect';
  tags: string[];
  notes: string;
  isConsultant?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Employee {
  id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
}

export interface ConsultantRelationship {
  consultantId?: string;
  clientId?: string;
  type: 'general' | 'private_debt' | 'hedge_fund';
  relationship: 'advisory' | 'discretionary';
  status: 'active' | 'inactive';
}