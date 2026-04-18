// lib/types.ts
export type ContractStatus = 'active' | 'draft' | 'review' | 'expired' | 'terminated'

export interface Contract {
  id: string
  name: string
  type: string
  templateId: string
  party: string
  partyEmail?: string
  value: string
  status: ContractStatus
  startDate: string
  endDate: string
  owner: string
  tags: string[]
  content: string
  notes?: string
  createdAt: string
  updatedAt: string
  history: HistoryEntry[]
}

export interface HistoryEntry {
  id: string
  event: string
  user: string
  timestamp: string
}

export interface Contact {
  id: string
  name: string
  company: string
  email: string
  phone: string
  contractIds: string[]
  createdAt: string
}

export interface Template {
  id: string
  name: string
  type: string
  description: string
  icon: string
  category: 'legal' | 'business' | 'property' | 'hr' | 'tech'
  fields: TemplateField[]
  baseContent: string
}

export interface TemplateField {
  key: string
  label: string
  type: 'text' | 'date' | 'number' | 'textarea' | 'select'
  placeholder?: string
  options?: string[]
  required?: boolean
}
