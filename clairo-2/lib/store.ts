// lib/store.ts
import { Contract, Contact, Template } from './types'

export const TEMPLATES: Template[] = [
  {
    id: 'nda',
    name: 'Non-Disclosure Agreement',
    type: 'NDA',
    description: 'Protect confidential information exchanged between parties',
    icon: '🔐',
    category: 'legal',
    fields: [
      { key: 'party1', label: 'Disclosing Party', type: 'text', placeholder: 'Your company name', required: true },
      { key: 'party2', label: 'Receiving Party', type: 'text', placeholder: 'Other party name', required: true },
      { key: 'purpose', label: 'Purpose of Disclosure', type: 'text', placeholder: 'e.g. Evaluating a potential business partnership' },
      { key: 'duration', label: 'Confidentiality Duration', type: 'select', options: ['1 year', '2 years', '3 years', '5 years', 'Indefinite'] },
      { key: 'jurisdiction', label: 'Governing Jurisdiction', type: 'text', placeholder: 'e.g. New Delhi, India' },
    ],
    baseContent: ''
  },
  {
    id: 'service',
    name: 'Service Agreement',
    type: 'Service Agreement',
    description: 'Define scope, deliverables, and payment for services rendered',
    icon: '🤝',
    category: 'business',
    fields: [
      { key: 'client', label: 'Client Name', type: 'text', required: true },
      { key: 'provider', label: 'Service Provider', type: 'text', required: true },
      { key: 'services', label: 'Services Description', type: 'textarea', placeholder: 'Describe the services in detail' },
      { key: 'fee', label: 'Total Fee', type: 'text', placeholder: 'e.g. ₹1,50,000' },
      { key: 'paymentSchedule', label: 'Payment Schedule', type: 'select', options: ['Upfront', '50% upfront, 50% on completion', 'Monthly', 'Milestone-based', 'On completion'] },
      { key: 'deliverables', label: 'Key Deliverables', type: 'textarea', placeholder: 'List the deliverables' },
    ],
    baseContent: ''
  },
  {
    id: 'retainer',
    name: 'Retainer Agreement',
    type: 'Retainer Agreement',
    description: 'Ongoing monthly engagement with fixed fee structure',
    icon: '📅',
    category: 'business',
    fields: [
      { key: 'client', label: 'Client Name', type: 'text', required: true },
      { key: 'consultant', label: 'Consultant / Agency', type: 'text', required: true },
      { key: 'monthlyFee', label: 'Monthly Retainer Fee', type: 'text', placeholder: 'e.g. ₹50,000/month' },
      { key: 'hoursPerMonth', label: 'Hours Per Month', type: 'text', placeholder: 'e.g. 40 hours' },
      { key: 'scope', label: 'Scope of Work', type: 'textarea', placeholder: 'Describe monthly deliverables and responsibilities' },
    ],
    baseContent: ''
  },
  {
    id: 'freelance',
    name: 'Freelance Contract',
    type: 'Freelance Contract',
    description: 'Project-based contract for independent contractors',
    icon: '💼',
    category: 'business',
    fields: [
      { key: 'client', label: 'Client Name', type: 'text', required: true },
      { key: 'freelancer', label: 'Freelancer Name', type: 'text', required: true },
      { key: 'projectName', label: 'Project Name', type: 'text', placeholder: 'e.g. E-commerce Website Build' },
      { key: 'projectFee', label: 'Project Fee', type: 'text', placeholder: 'e.g. ₹80,000' },
      { key: 'deliverables', label: 'Deliverables', type: 'textarea', placeholder: 'What will the freelancer deliver?' },
      { key: 'revisions', label: 'Number of Revisions', type: 'select', options: ['1', '2', '3', 'Unlimited', 'As agreed'] },
    ],
    baseContent: ''
  },
  {
    id: 'lease',
    name: 'Lease / Rental Agreement',
    type: 'Lease Agreement',
    description: 'Commercial or residential property rental terms',
    icon: '🏢',
    category: 'property',
    fields: [
      { key: 'landlord', label: 'Landlord / Owner', type: 'text', required: true },
      { key: 'tenant', label: 'Tenant / Lessee', type: 'text', required: true },
      { key: 'property', label: 'Property Address', type: 'textarea', placeholder: 'Full address of the property' },
      { key: 'monthlyRent', label: 'Monthly Rent', type: 'text', placeholder: 'e.g. ₹25,000/month' },
      { key: 'deposit', label: 'Security Deposit', type: 'text', placeholder: 'e.g. ₹75,000 (3 months)' },
      { key: 'purpose', label: 'Purpose of Use', type: 'select', options: ['Commercial Office', 'Retail', 'Residential', 'Warehouse / Storage', 'Mixed Use'] },
    ],
    baseContent: ''
  },
  {
    id: 'mou',
    name: 'MOU / Letter of Intent',
    type: 'MOU',
    description: 'Non-binding framework establishing intent for future agreements',
    icon: '📝',
    category: 'legal',
    fields: [
      { key: 'party1', label: 'First Party', type: 'text', required: true },
      { key: 'party2', label: 'Second Party', type: 'text', required: true },
      { key: 'purpose', label: 'Purpose / Intent', type: 'textarea', placeholder: 'What is the intent of this MOU?' },
      { key: 'responsibilities', label: 'Key Responsibilities', type: 'textarea', placeholder: 'Brief outline of what each party will do' },
    ],
    baseContent: ''
  },
  {
    id: 'vendor',
    name: 'Vendor Agreement',
    type: 'Vendor Agreement',
    description: 'Procurement, supply, and vendor terms for small businesses',
    icon: '📦',
    category: 'business',
    fields: [
      { key: 'buyer', label: 'Buyer / Company', type: 'text', required: true },
      { key: 'vendor', label: 'Vendor / Supplier', type: 'text', required: true },
      { key: 'goods', label: 'Goods / Services Supplied', type: 'textarea', placeholder: 'Describe what the vendor will supply' },
      { key: 'paymentTerms', label: 'Payment Terms', type: 'select', options: ['Net 15', 'Net 30', 'Net 45', 'Advance Payment', 'COD'] },
      { key: 'orderValue', label: 'Estimated Order Value', type: 'text', placeholder: 'e.g. ₹2,00,000/year' },
    ],
    baseContent: ''
  },
  {
    id: 'employment',
    name: 'Offer Letter / Employment',
    type: 'Employment Letter',
    description: 'Formal offer letter with role, compensation, and terms',
    icon: '👤',
    category: 'hr',
    fields: [
      { key: 'company', label: 'Company Name', type: 'text', required: true },
      { key: 'employee', label: 'Employee Name', type: 'text', required: true },
      { key: 'role', label: 'Role / Designation', type: 'text', placeholder: 'e.g. Senior Developer' },
      { key: 'salary', label: 'Annual CTC / Salary', type: 'text', placeholder: 'e.g. ₹8,00,000 per annum' },
      { key: 'startDate', label: 'Joining Date', type: 'date' },
      { key: 'noticePeriod', label: 'Notice Period', type: 'select', options: ['15 days', '30 days', '60 days', '90 days'] },
    ],
    baseContent: ''
  },
  {
    id: 'license',
    name: 'Software License',
    type: 'License Agreement',
    description: 'SaaS or software usage rights, restrictions, and terms',
    icon: '💻',
    category: 'tech',
    fields: [
      { key: 'licensor', label: 'Licensor (Software Owner)', type: 'text', required: true },
      { key: 'licensee', label: 'Licensee (User/Company)', type: 'text', required: true },
      { key: 'software', label: 'Software / Product Name', type: 'text', placeholder: 'e.g. Clairo CLM Platform' },
      { key: 'licenseType', label: 'License Type', type: 'select', options: ['Single User', 'Multi-User (up to 5)', 'Enterprise', 'SaaS Subscription'] },
      { key: 'fee', label: 'License Fee', type: 'text', placeholder: 'e.g. $299/month or ₹25,000/year' },
    ],
    baseContent: ''
  },
]

const SEED_CONTRACTS: Contract[] = [
  {
    id: 'c1',
    name: 'Website Redesign Agreement',
    type: 'Service Agreement',
    templateId: 'service',
    party: 'TechVentures Ltd',
    partyEmail: 'legal@techventures.in',
    value: '₹2,40,000',
    status: 'active',
    startDate: '2025-01-15',
    endDate: '2025-12-31',
    owner: 'Rahul K.',
    tags: ['web', 'design'],
    notes: 'Includes 3 rounds of revisions. Monthly check-ins every 1st Friday.',
    content: `SERVICE AGREEMENT

This Service Agreement ("Agreement") is entered into as of January 15, 2025, between TechVentures Ltd ("Client") and Your Company ("Service Provider").

1. SERVICES
Service Provider agrees to deliver a complete website redesign including UI/UX design, frontend development, CMS integration, and production deployment.

2. PAYMENT
Client agrees to pay ₹2,40,000 structured as:
- ₹80,000 upon signing
- ₹80,000 at design approval milestone
- ₹80,000 upon final delivery

3. TERM
This Agreement commences January 15, 2025 and terminates upon delivery or December 31, 2025, whichever is earlier.

4. INTELLECTUAL PROPERTY
All work product becomes property of Client upon receipt of full payment.

5. CONFIDENTIALITY
Both parties agree to keep all business information confidential during and after the term.

6. REVISIONS
Up to 3 rounds of revisions are included. Additional revisions billed at ₹5,000/hour.

7. TERMINATION
Either party may terminate with 30 days written notice. Completed work must be compensated.

8. GOVERNING LAW
This Agreement is governed by the laws of India. Disputes resolved in Chandigarh courts.

________________________        ________________________
TechVentures Ltd                 Your Company
Date: ___________               Date: ___________`,
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-01-15T09:30:00Z',
    history: [
      { id: 'h1', event: 'Contract created', user: 'Rahul K.', timestamp: '2025-01-10T10:00:00Z' },
      { id: 'h2', event: 'Sent to TechVentures for review', user: 'Rahul K.', timestamp: '2025-01-12T11:00:00Z' },
      { id: 'h3', event: 'Signed and activated', user: 'System', timestamp: '2025-01-15T09:30:00Z' },
    ]
  },
  {
    id: 'c2',
    name: 'Content Marketing Retainer',
    type: 'Retainer Agreement',
    templateId: 'retainer',
    party: 'GreenLeaf Media',
    partyEmail: 'contracts@greenleaf.in',
    value: '₹45,000/mo',
    status: 'active',
    startDate: '2025-03-01',
    endDate: '2026-02-28',
    owner: 'Priya S.',
    tags: ['marketing', 'retainer'],
    notes: 'Deliverables: 8 blog posts, 20 social posts, 2 newsletters per month.',
    content: `RETAINER AGREEMENT

This Retainer Agreement is between GreenLeaf Media ("Client") and Your Company ("Consultant"), effective March 1, 2025.

1. SCOPE OF SERVICES
Consultant will provide monthly content marketing services including:
- 8 long-form blog posts (800–1200 words each)
- 20 social media posts (LinkedIn, Instagram, Twitter)
- 2 email newsletters with design and copy

2. RETAINER FEE
₹45,000 per month, payable by the 1st of each month via bank transfer.

3. TERM
March 1, 2025 to February 28, 2026. Renewable by mutual written consent.

4. INTELLECTUAL PROPERTY
All content created becomes property of Client upon monthly payment.

5. REVISIONS
Up to 2 rounds of revisions per deliverable included.

6. TERMINATION
Either party may terminate with 45 days written notice.

________________________        ________________________
GreenLeaf Media                  Your Company
Date: ___________               Date: ___________`,
    createdAt: '2025-02-20T09:00:00Z',
    updatedAt: '2025-03-01T00:00:00Z',
    history: [
      { id: 'h1', event: 'Contract drafted', user: 'Priya S.', timestamp: '2025-02-20T09:00:00Z' },
      { id: 'h2', event: 'Activated', user: 'System', timestamp: '2025-03-01T00:00:00Z' },
    ]
  },
  {
    id: 'c3',
    name: 'Office Space Sublease',
    type: 'Lease Agreement',
    templateId: 'lease',
    party: 'Apex Spaces Pvt Ltd',
    value: '₹18,000/mo',
    status: 'active',
    startDate: '2024-07-01',
    endDate: '2025-06-30',
    owner: 'Amit J.',
    tags: ['property', 'office'],
    notes: 'Includes 2 parking spots. Maintenance charged separately at ₹2,000/month.',
    content: `SUBLEASE AGREEMENT

This Sublease is between Apex Spaces Pvt Ltd ("Sublessor") and Your Company ("Sublessee") for premises at 402, Tower B, Sector 17, Chandigarh.

1. PREMISES
400 sq ft furnished office space including 2 workstations, conference room access, and pantry.

2. TERM
July 1, 2024 to June 30, 2025. Renewable with 60 days notice.

3. RENT
₹18,000 per month plus ₹2,000 maintenance charges, payable by the 5th of each month.

4. SECURITY DEPOSIT
₹54,000 (3 months) paid upfront, refundable upon vacating.

5. USE
For commercial office purposes only. No subletting without written consent.

6. GOVERNING LAW
Subject to the laws of the State of Punjab and Haryana.

________________________        ________________________
Apex Spaces Pvt Ltd              Your Company
Date: ___________               Date: ___________`,
    createdAt: '2024-06-15T10:00:00Z',
    updatedAt: '2024-07-01T00:00:00Z',
    history: [
      { id: 'h1', event: 'Contract created', user: 'Amit J.', timestamp: '2024-06-15T10:00:00Z' },
      { id: 'h2', event: 'Signed and activated', user: 'System', timestamp: '2024-07-01T00:00:00Z' },
    ]
  },
  {
    id: 'c4',
    name: 'Freelance Developer NDA',
    type: 'NDA',
    templateId: 'nda',
    party: 'Deepak Sharma',
    partyEmail: 'deepak.sharma@dev.in',
    value: '—',
    status: 'review',
    startDate: '2025-04-01',
    endDate: '2027-03-31',
    owner: 'Rahul K.',
    tags: ['nda', 'tech'],
    notes: 'Pending counterparty signature. Follow up by April 10.',
    content: `NON-DISCLOSURE AGREEMENT

This NDA is between Your Company ("Disclosing Party") and Deepak Sharma ("Receiving Party"), effective April 1, 2025.

1. CONFIDENTIAL INFORMATION
Receiving Party agrees not to disclose any proprietary information, trade secrets, client data, business strategies, source code, or financial information belonging to Disclosing Party.

2. TERM
This agreement is effective for 2 years from the date of signing.

3. OBLIGATIONS
Receiving Party shall:
- Use confidential information only for the specific project
- Not copy or distribute confidential materials
- Return or destroy materials upon request

4. EXCEPTIONS
Information that is publicly known, independently developed, or received from a third party without restriction is excluded.

5. REMEDIES
Breach of this agreement will cause irreparable harm entitling Disclosing Party to seek injunctive relief without bond.

________________________        ________________________
Your Company                     Deepak Sharma
Date: ___________               Date: ___________`,
    createdAt: '2025-03-28T14:00:00Z',
    updatedAt: '2025-04-01T09:00:00Z',
    history: [
      { id: 'h1', event: 'NDA drafted', user: 'Rahul K.', timestamp: '2025-03-28T14:00:00Z' },
      { id: 'h2', event: 'Sent for review', user: 'Rahul K.', timestamp: '2025-04-01T09:00:00Z' },
    ]
  },
  {
    id: 'c5',
    name: 'SaaS Platform License',
    type: 'License Agreement',
    templateId: 'license',
    party: 'CloudStack Inc.',
    value: '$299/mo',
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2026-12-31',
    owner: 'Priya S.',
    tags: ['software', 'saas'],
    notes: 'Auto-renews annually. Cancel 90 days before end date to avoid renewal.',
    content: `SOFTWARE LICENSE AGREEMENT

This License Agreement governs use of the CloudStack SaaS platform by Your Company ("Licensee"), effective January 1, 2024.

1. LICENSE GRANT
CloudStack Inc. grants a non-exclusive, non-transferable license for internal business use by up to 10 users.

2. RESTRICTIONS
Licensee may not sublicense, resell, reverse-engineer, or create derivative works of the software.

3. SUPPORT
Standard support (email, 48hr response) included. Priority support available at $99/month additional.

4. DATA & PRIVACY
CloudStack complies with applicable data protection laws. Customer data is not shared with third parties.

5. TERM & RENEWAL
License term is January 1, 2024 to December 31, 2026. Auto-renews annually unless cancelled 90 days prior.

________________________        ________________________
CloudStack Inc.                  Your Company
Date: ___________               Date: ___________`,
    createdAt: '2023-12-20T10:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    history: [
      { id: 'h1', event: 'License agreement signed', user: 'Priya S.', timestamp: '2023-12-20T10:00:00Z' },
    ]
  },
  {
    id: 'c6',
    name: 'Photography Services Contract',
    type: 'Service Agreement',
    templateId: 'service',
    party: 'Lens & Light Studio',
    value: '₹35,000',
    status: 'draft',
    startDate: '2025-05-01',
    endDate: '2025-05-31',
    owner: 'Amit J.',
    tags: ['creative', 'photography'],
    notes: 'Draft pending internal approval before sending.',
    content: `SERVICE AGREEMENT — DRAFT

This contract is pending final review.

1. SERVICES
Product photography for e-commerce catalog: 50 products, 3 angles each, white background, post-processed.

2. DELIVERABLES
High-resolution JPEG and PNG files delivered within 7 business days of shoot.

3. FEE
₹35,000 flat fee including studio rental, photographer, and post-processing. 50% advance required.

4. INTELLECTUAL PROPERTY
All images become property of client upon full payment.

[DRAFT — NOT SIGNED]`,
    createdAt: '2025-04-10T11:00:00Z',
    updatedAt: '2025-04-10T11:00:00Z',
    history: [
      { id: 'h1', event: 'Draft created', user: 'Amit J.', timestamp: '2025-04-10T11:00:00Z' },
    ]
  },
  {
    id: 'c7',
    name: 'Vendor Supply Agreement 2024',
    type: 'Vendor Agreement',
    templateId: 'vendor',
    party: 'Mumbai Print House',
    value: '₹1,20,000',
    status: 'expired',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    owner: 'Priya S.',
    tags: ['vendor', 'print'],
    notes: 'Expired. Consider renewing — good vendor relationship.',
    content: `VENDOR AGREEMENT — EXPIRED

This agreement expired December 31, 2024.

1. SCOPE
Annual supply of printed marketing materials including brochures, banners, and business cards.

2. PRICING
Agreed rates as per rate card dated January 1, 2024. Volume discounts applicable above ₹20,000/order.

3. PAYMENT
Net 30 from invoice date.

[EXPIRED — PLEASE RENEW IF REQUIRED]`,
    createdAt: '2023-12-20T09:00:00Z',
    updatedAt: '2024-12-31T23:59:00Z',
    history: [
      { id: 'h1', event: 'Agreement signed', user: 'Priya S.', timestamp: '2024-01-01T00:00:00Z' },
      { id: 'h2', event: 'Agreement expired', user: 'System', timestamp: '2024-12-31T23:59:00Z' },
    ]
  },
  {
    id: 'c8',
    name: 'Consulting Services MOU',
    type: 'MOU',
    templateId: 'mou',
    party: 'InnovateTech Solutions',
    value: '₹75,000',
    status: 'draft',
    startDate: '2025-04-20',
    endDate: '2025-07-31',
    owner: 'Rahul K.',
    tags: ['consulting'],
    notes: 'Strategic tech consulting for their digital transformation initiative.',
    content: `MEMORANDUM OF UNDERSTANDING

This MOU outlines the intent to establish a consulting engagement between InnovateTech Solutions ("Client") and Your Company ("Consultant"), effective April 20, 2025.

1. PURPOSE
Strategic technology consulting for digital transformation covering cloud migration, process automation, and team training.

2. SCOPE
12 hours/week over a 3-month period. Deliverables include assessment report, roadmap, and 2 training sessions.

3. COMPENSATION
₹75,000 total, paid in 3 monthly installments of ₹25,000.

4. NON-BINDING
This MOU is non-binding and represents an intent to collaborate. A formal Service Agreement will follow.

________________________        ________________________
InnovateTech Solutions           Your Company
Date: ___________               Date: ___________`,
    createdAt: '2025-04-15T10:00:00Z',
    updatedAt: '2025-04-15T10:00:00Z',
    history: [
      { id: 'h1', event: 'MOU draft created', user: 'Rahul K.', timestamp: '2025-04-15T10:00:00Z' },
    ]
  },
]

const SEED_CONTACTS: Contact[] = [
  { id: 'ct1', name: 'Rahul Kumar', company: 'TechVentures Ltd', email: 'rahul@techventures.in', phone: '+91 98765 43210', contractIds: ['c1', 'c4'], createdAt: '2025-01-01T00:00:00Z' },
  { id: 'ct2', name: 'Priya Singh', company: 'GreenLeaf Media', email: 'priya@greenleaf.in', phone: '+91 87654 32109', contractIds: ['c2', 'c5', 'c7'], createdAt: '2025-01-01T00:00:00Z' },
  { id: 'ct3', name: 'Amit Joshi', company: 'Apex Spaces Pvt Ltd', email: 'amit@apexspaces.in', phone: '+91 76543 21098', contractIds: ['c3', 'c6'], createdAt: '2025-01-01T00:00:00Z' },
  { id: 'ct4', name: 'Deepak Sharma', company: 'Independent Developer', email: 'deepak.sharma@dev.in', phone: '+91 65432 10987', contractIds: ['c4'], createdAt: '2025-03-01T00:00:00Z' },
]

// Storage helpers
export function getContracts(): Contract[] {
  if (typeof window === 'undefined') return SEED_CONTRACTS
  const stored = localStorage.getItem('clairo_contracts')
  if (!stored) {
    localStorage.setItem('clairo_contracts', JSON.stringify(SEED_CONTRACTS))
    return SEED_CONTRACTS
  }
  return JSON.parse(stored)
}

export function saveContracts(contracts: Contract[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('clairo_contracts', JSON.stringify(contracts))
}

export function getContacts(): Contact[] {
  if (typeof window === 'undefined') return SEED_CONTACTS
  const stored = localStorage.getItem('clairo_contacts')
  if (!stored) {
    localStorage.setItem('clairo_contacts', JSON.stringify(SEED_CONTACTS))
    return SEED_CONTACTS
  }
  return JSON.parse(stored)
}

export function saveContacts(contacts: Contact[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('clairo_contacts', JSON.stringify(contacts))
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}
