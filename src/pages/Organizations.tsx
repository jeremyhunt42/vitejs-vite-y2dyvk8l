import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, Users, DollarSign, Target, Plus, Search, ListFilter as Filter, Mail, Phone, Globe, MapPin, CreditCard as Edit, Eye, ExternalLink, User, Activity } from 'lucide-react';
import { formatCurrency, formatDate } from '../lib/utils';

// Mock data for organizations
const mockOrganizations = [
  {
    id: '1',
    name: 'CalPERS',
    type: 'pension',
    aum: 450000000000,
    headquarters: 'Sacramento, CA',
    website: 'www.calpers.ca.gov',
    description: 'Largest public pension fund in the United States',
    employees: [
      {
        id: '1',
        name: 'Nicole Musicco',
        title: 'Chief Investment Officer',
        email: 'nicole.musicco@calpers.ca.gov',
        phone: '+1 (916) 795-3400',
        department: 'Investment Office',
        isPrimary: true,
        notes: 'Key decision maker for alternative investments'
      },
      {
        id: '2',
        name: 'Stefan Dunatov',
        title: 'Managing Investment Director, Private Equity',
        email: 'stefan.dunatov@calpers.ca.gov',
        phone: '+1 (916) 795-3401',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Oversees private equity and credit allocations'
      },
      {
        id: '3',
        name: 'Lisa Middleton',
        title: 'Investment Director, Fixed Income',
        email: 'lisa.middleton@calpers.ca.gov',
        phone: '+1 (916) 795-3402',
        department: 'Fixed Income',
        isPrimary: false,
        notes: 'Manages credit and fixed income strategies'
      }
    ],
    consultantRelationships: [
      {
        consultantId: '5',
        type: 'general',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2020-01-01'),
        notes: 'General investment consulting services'
      },
      {
        consultantId: '6',
        type: 'private_debt',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2021-06-01'),
        notes: 'Specialized private debt consulting'
      }
    ],
    openOpportunities: 3,
    totalOpportunityValue: 750000000,
    lastMeeting: new Date('2024-01-14'),
    nextMeeting: new Date('2024-02-19'),
    status: 'active',
    tags: ['pension', 'public', 'large cap'],
    notes: 'Key strategic relationship. Focus on ESG and infrastructure investments.',
    founded: 1932,
    investmentFocus: ['Private Equity', 'Real Estate', 'Infrastructure', 'Credit'],
    geographicFocus: ['North America', 'Europe', 'Asia Pacific'],
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2024-01-14')
  },
  {
    id: '2',
    name: 'Harvard Management Company',
    type: 'endowment',
    aum: 53200000000,
    headquarters: 'Boston, MA',
    website: 'www.hmc.harvard.edu',
    description: 'Investment management company for Harvard University endowment',
    employees: [
      {
        id: '4',
        name: 'N.P. Narvekar',
        title: 'Chief Executive Officer',
        email: 'nnarvekar@hmc.harvard.edu',
        phone: '+1 (617) 523-4400',
        department: 'Executive',
        isPrimary: true,
        notes: 'CEO and CIO, leads investment strategy'
      },
      {
        id: '5',
        name: 'Robert Ettl',
        title: 'Managing Director, Private Markets',
        email: 'rettl@hmc.harvard.edu',
        phone: '+1 (617) 523-4401',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Oversees private equity and credit investments'
      },
      {
        id: '6',
        name: 'James Rothenberg',
        title: 'Managing Director, Public Markets',
        email: 'jrothenberg@hmc.harvard.edu',
        phone: '+1 (617) 523-4402',
        department: 'Public Markets',
        isPrimary: false,
        notes: 'Manages public equity and fixed income'
      },
      {
        id: '7',
        name: 'Sarah Chen',
        title: 'Investment Director, Alternative Credit',
        email: 'schen@hmc.harvard.edu',
        phone: '+1 (617) 523-4403',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Focuses on credit and distressed strategies'
      }
    ],
    consultantRelationships: [
      {
        consultantId: '5',
        type: 'general',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2019-03-01'),
        notes: 'Strategic asset allocation consulting'
      }
    ],
    openOpportunities: 2,
    totalOpportunityValue: 400000000,
    lastMeeting: new Date('2024-01-10'),
    nextMeeting: new Date('2024-02-15'),
    status: 'active',
    tags: ['endowment', 'ivy league', 'sophisticated'],
    notes: 'Highly sophisticated investor. Focus on innovation and emerging managers.',
    founded: 1974,
    investmentFocus: ['Private Equity', 'Hedge Funds', 'Real Estate', 'Natural Resources'],
    geographicFocus: ['Global'],
    createdAt: new Date('2023-02-01'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '3',
    name: 'Rockefeller Capital Management',
    type: 'family_office',
    aum: 28000000000,
    headquarters: 'New York, NY',
    website: 'www.rockco.com',
    description: 'Leading independent financial services firm serving ultra-high-net-worth individuals',
    employees: [
      {
        id: '8',
        name: 'Greg Fleming',
        title: 'Chief Executive Officer',
        email: 'gfleming@rockco.com',
        phone: '+1 (212) 549-5100',
        department: 'Executive',
        isPrimary: true,
        notes: 'CEO, former Morgan Stanley executive'
      },
      {
        id: '9',
        name: 'Jimmy Chang',
        title: 'Chief Investment Officer',
        email: 'jchang@rockco.com',
        phone: '+1 (212) 549-5101',
        department: 'Investment Office',
        isPrimary: false,
        notes: 'CIO, oversees investment strategy and manager selection'
      },
      {
        id: '10',
        name: 'Michael Outlaw',
        title: 'Managing Director, Alternative Investments',
        email: 'moutlaw@rockco.com',
        phone: '+1 (212) 549-5102',
        department: 'Alternatives',
        isPrimary: false,
        notes: 'Leads alternative investment sourcing and due diligence'
      },
      {
        id: '11',
        name: 'Lisa Wang',
        title: 'Senior Director, Private Credit',
        email: 'lwang@rockco.com',
        phone: '+1 (212) 549-5103',
        department: 'Alternatives',
        isPrimary: false,
        notes: 'Specialist in private credit and direct lending strategies'
      }
    ],
    consultantRelationships: [],
    openOpportunities: 4,
    totalOpportunityValue: 600000000,
    lastMeeting: new Date('2024-01-08'),
    nextMeeting: new Date('2024-02-12'),
    status: 'active',
    tags: ['family office', 'UHNW', 'multi-family'],
    notes: 'Multi-family office with sophisticated investment approach. Strong interest in private credit.',
    founded: 2018,
    investmentFocus: ['Private Equity', 'Private Credit', 'Real Estate', 'Hedge Funds'],
    geographicFocus: ['North America', 'Europe'],
    createdAt: new Date('2023-03-01'),
    updatedAt: new Date('2024-01-08')
  },
  {
    id: '4',
    name: 'MetLife Investment Management',
    type: 'insurance',
    aum: 650000000000,
    headquarters: 'New York, NY',
    website: 'investments.metlife.com',
    description: 'Institutional investment management arm of MetLife',
    employees: [
      {
        id: '12',
        name: 'Steven Goulart',
        title: 'Chief Investment Officer',
        email: 'sgoulart@metlife.com',
        phone: '+1 (212) 578-2000',
        department: 'Investment Office',
        isPrimary: true,
        notes: 'CIO for MetLife Investment Management'
      },
      {
        id: '13',
        name: 'Drew Bowden',
        title: 'Managing Director, Private Markets',
        email: 'dbowden@metlife.com',
        phone: '+1 (212) 578-2001',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Oversees private equity, real estate, and credit investments'
      },
      {
        id: '14',
        name: 'Jennifer Liu',
        title: 'Senior Director, Credit Investments',
        email: 'jliu@metlife.com',
        phone: '+1 (212) 578-2002',
        department: 'Fixed Income',
        isPrimary: false,
        notes: 'Manages corporate credit and structured products'
      },
      {
        id: '15',
        name: 'Robert Martinez',
        title: 'Director, Alternative Credit',
        email: 'rmartinez@metlife.com',
        phone: '+1 (212) 578-2003',
        department: 'Alternatives',
        isPrimary: false,
        notes: 'Focuses on private credit and specialty finance'
      }
    ],
    consultantRelationships: [
      {
        consultantId: '6',
        type: 'private_debt',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2022-01-01'),
        notes: 'Private debt strategy consulting'
      }
    ],
    openOpportunities: 5,
    totalOpportunityValue: 1200000000,
    lastMeeting: new Date('2024-01-12'),
    nextMeeting: new Date('2024-02-20'),
    status: 'active',
    tags: ['insurance', 'institutional', 'large scale'],
    notes: 'Major insurance investor with significant appetite for private credit and real estate.',
    founded: 1868,
    investmentFocus: ['Private Credit', 'Real Estate', 'Infrastructure', 'Corporate Credit'],
    geographicFocus: ['Global'],
    createdAt: new Date('2023-04-01'),
    updatedAt: new Date('2024-01-12')
  },
  {
    id: '5',
    name: 'Cambridge Associates',
    type: 'consultant',
    aum: 0,
    headquarters: 'Boston, MA',
    website: 'www.cambridgeassociates.com',
    description: 'Global investment consulting firm serving institutional investors',
    employees: [
      {
        id: '16',
        name: 'Tim Recker',
        title: 'Managing Director',
        email: 'trecker@cambridgeassociates.com',
        phone: '+1 (617) 547-2600',
        department: 'Consulting',
        isPrimary: true,
        notes: 'Senior consultant specializing in alternative investments'
      },
      {
        id: '17',
        name: 'Sarah Johnson',
        title: 'Principal, Private Markets',
        email: 'sjohnson@cambridgeassociates.com',
        phone: '+1 (617) 547-2601',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Leads private equity and credit research'
      },
      {
        id: '18',
        name: 'Michael Davis',
        title: 'Vice President, Manager Research',
        email: 'mdavis@cambridgeassociates.com',
        phone: '+1 (617) 547-2602',
        department: 'Research',
        isPrimary: false,
        notes: 'Conducts due diligence on investment managers'
      },
      {
        id: '19',
        name: 'Emily Wilson',
        title: 'Senior Associate, Credit Strategies',
        email: 'ewilson@cambridgeassociates.com',
        phone: '+1 (617) 547-2603',
        department: 'Research',
        isPrimary: false,
        notes: 'Specialist in credit and fixed income strategies'
      }
    ],
    clientRelationships: [
      {
        clientId: '1',
        type: 'general',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2020-01-01'),
        notes: 'General investment consulting services'
      },
      {
        clientId: '2',
        type: 'general',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2019-03-01'),
        notes: 'Strategic asset allocation consulting'
      },
      {
        clientId: '7',
        type: 'general',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2021-01-01'),
        notes: 'Investment strategy and manager selection'
      }
    ],
    isConsultant: true,
    openOpportunities: 0,
    totalOpportunityValue: 0,
    lastMeeting: new Date('2024-01-15'),
    nextMeeting: new Date('2024-02-22'),
    status: 'active',
    tags: ['consultant', 'institutional', 'research'],
    notes: 'Leading investment consultant. Strong relationship and source of referrals.',
    founded: 1973,
    investmentFocus: ['Asset Allocation', 'Manager Selection', 'Portfolio Construction'],
    geographicFocus: ['Global'],
    createdAt: new Date('2023-05-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '6',
    name: 'Wilshire Associates',
    type: 'consultant',
    aum: 0,
    headquarters: 'Santa Monica, CA',
    website: 'www.wilshire.com',
    description: 'Independent investment advisory and technology solutions firm',
    employees: [
      {
        id: '20',
        name: 'Jason Schwarz',
        title: 'Managing Director',
        email: 'jschwarz@wilshire.com',
        phone: '+1 (310) 451-3051',
        department: 'Consulting',
        isPrimary: true,
        notes: 'Senior consultant with expertise in private debt'
      },
      {
        id: '21',
        name: 'Amanda Rodriguez',
        title: 'Principal, Alternative Investments',
        email: 'arodriguez@wilshire.com',
        phone: '+1 (310) 451-3052',
        department: 'Alternatives',
        isPrimary: false,
        notes: 'Specializes in private markets and alternative credit'
      },
      {
        id: '22',
        name: 'David Kim',
        title: 'Vice President, Credit Research',
        email: 'dkim@wilshire.com',
        phone: '+1 (310) 451-3053',
        department: 'Research',
        isPrimary: false,
        notes: 'Leads credit strategy research and manager evaluation'
      },
      {
        id: '23',
        name: 'Rachel Green',
        title: 'Senior Analyst, Private Debt',
        email: 'rgreen@wilshire.com',
        phone: '+1 (310) 451-3054',
        department: 'Research',
        isPrimary: false,
        notes: 'Focuses on direct lending and specialty finance'
      }
    ],
    clientRelationships: [
      {
        clientId: '1',
        type: 'private_debt',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2021-06-01'),
        notes: 'Specialized private debt consulting'
      },
      {
        clientId: '4',
        type: 'private_debt',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2022-01-01'),
        notes: 'Private debt strategy consulting'
      }
    ],
    isConsultant: true,
    openOpportunities: 0,
    totalOpportunityValue: 0,
    lastMeeting: new Date('2024-01-18'),
    nextMeeting: new Date('2024-02-25'),
    status: 'active',
    tags: ['consultant', 'private debt', 'specialist'],
    notes: 'Specialized consultant with strong private debt expertise. Key relationship for deal flow.',
    founded: 1972,
    investmentFocus: ['Private Debt', 'Alternative Credit', 'Manager Research'],
    geographicFocus: ['North America', 'Europe'],
    createdAt: new Date('2023-06-01'),
    updatedAt: new Date('2024-01-18')
  },
  {
    id: '7',
    name: 'Ontario Teachers\' Pension Plan',
    type: 'pension',
    aum: 247500000000,
    headquarters: 'Toronto, ON',
    website: 'www.otpp.com',
    description: 'Defined benefit pension plan for Ontario\'s teachers',
    employees: [
      {
        id: '24',
        name: 'Jo Taylor',
        title: 'Chief Executive Officer',
        email: 'jo.taylor@otpp.com',
        phone: '+1 (416) 228-5900',
        department: 'Executive',
        isPrimary: true,
        notes: 'CEO of Ontario Teachers\' Pension Plan'
      },
      {
        id: '25',
        name: 'Ziad Hindo',
        title: 'Chief Investment Officer',
        email: 'ziad.hindo@otpp.com',
        phone: '+1 (416) 228-5901',
        department: 'Investment Office',
        isPrimary: false,
        notes: 'CIO responsible for investment strategy'
      },
      {
        id: '26',
        name: 'Ben Chan',
        title: 'Senior Managing Director, Credit Investments',
        email: 'ben.chan@otpp.com',
        phone: '+1 (416) 228-5902',
        department: 'Credit',
        isPrimary: false,
        notes: 'Leads credit investment strategies'
      },
      {
        id: '27',
        name: 'Tracy Abel',
        title: 'Managing Director, Private Capital',
        email: 'tracy.abel@otpp.com',
        phone: '+1 (416) 228-5903',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Oversees private equity and credit investments'
      }
    ],
    consultantRelationships: [
      {
        consultantId: '5',
        type: 'general',
        relationship: 'advisory',
        status: 'active',
        startDate: new Date('2021-01-01'),
        notes: 'Investment strategy and manager selection'
      }
    ],
    openOpportunities: 2,
    totalOpportunityValue: 500000000,
    lastMeeting: new Date('2024-01-16'),
    nextMeeting: new Date('2024-02-28'),
    status: 'active',
    tags: ['pension', 'canadian', 'sophisticated'],
    notes: 'Sophisticated Canadian pension plan with global investment approach.',
    founded: 1990,
    investmentFocus: ['Private Equity', 'Real Estate', 'Infrastructure', 'Credit'],
    geographicFocus: ['Global'],
    createdAt: new Date('2023-07-01'),
    updatedAt: new Date('2024-01-16')
  },
  {
    id: '8',
    name: 'Yale Investment Office',
    type: 'endowment',
    aum: 41400000000,
    headquarters: 'New Haven, CT',
    website: 'investments.yale.edu',
    description: 'Investment office managing Yale University\'s endowment',
    employees: [
      {
        id: '28',
        name: 'Matthew Mendelsohn',
        title: 'Chief Investment Officer',
        email: 'matthew.mendelsohn@yale.edu',
        phone: '+1 (203) 432-5000',
        department: 'Investment Office',
        isPrimary: true,
        notes: 'CIO of Yale Investment Office'
      },
      {
        id: '29',
        name: 'Stephanie Curcuru',
        title: 'Managing Director, Private Investments',
        email: 'stephanie.curcuru@yale.edu',
        phone: '+1 (203) 432-5001',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Oversees private equity and venture capital'
      },
      {
        id: '30',
        name: 'Dean Takahashi',
        title: 'Senior Director, Credit Strategies',
        email: 'dean.takahashi@yale.edu',
        phone: '+1 (203) 432-5002',
        department: 'Fixed Income',
        isPrimary: false,
        notes: 'Manages credit and fixed income investments'
      }
    ],
    consultantRelationships: [],
    openOpportunities: 1,
    totalOpportunityValue: 200000000,
    lastMeeting: new Date('2024-01-11'),
    nextMeeting: new Date('2024-03-05'),
    status: 'active',
    tags: ['endowment', 'ivy league', 'yale model'],
    notes: 'Pioneer of the endowment model. Focus on innovation and emerging managers.',
    founded: 1985,
    investmentFocus: ['Private Equity', 'Venture Capital', 'Hedge Funds', 'Real Assets'],
    geographicFocus: ['Global'],
    createdAt: new Date('2023-08-01'),
    updatedAt: new Date('2024-01-11')
  },
  {
    id: '9',
    name: 'Blackstone Family Investment Office',
    type: 'family_office',
    aum: 15000000000,
    headquarters: 'New York, NY',
    website: 'www.blackstone.com/family-office',
    description: 'Single family office serving ultra-high-net-worth family',
    employees: [
      {
        id: '31',
        name: 'Jonathan Gray',
        title: 'Chief Investment Officer',
        email: 'jgray@blackstone-fo.com',
        phone: '+1 (212) 583-5000',
        department: 'Investment Office',
        isPrimary: true,
        notes: 'CIO with focus on direct investments'
      },
      {
        id: '32',
        name: 'Maria Santos',
        title: 'Managing Director, Alternative Investments',
        email: 'msantos@blackstone-fo.com',
        phone: '+1 (212) 583-5001',
        department: 'Alternatives',
        isPrimary: false,
        notes: 'Leads alternative investment sourcing'
      },
      {
        id: '33',
        name: 'Kevin Lee',
        title: 'Director, Private Credit',
        email: 'klee@blackstone-fo.com',
        phone: '+1 (212) 583-5002',
        department: 'Credit',
        isPrimary: false,
        notes: 'Specialist in private credit and direct lending'
      }
    ],
    consultantRelationships: [],
    openOpportunities: 3,
    totalOpportunityValue: 450000000,
    lastMeeting: new Date('2024-01-09'),
    nextMeeting: new Date('2024-02-14'),
    status: 'active',
    tags: ['family office', 'single family', 'direct investment'],
    notes: 'Single family office with preference for direct investments and co-investments.',
    founded: 2010,
    investmentFocus: ['Private Equity', 'Private Credit', 'Real Estate', 'Direct Investments'],
    geographicFocus: ['North America', 'Europe'],
    createdAt: new Date('2023-09-01'),
    updatedAt: new Date('2024-01-09')
  },
  {
    id: '10',
    name: 'Prudential Financial',
    type: 'insurance',
    aum: 1400000000000,
    headquarters: 'Newark, NJ',
    website: 'www.prudential.com',
    description: 'Global financial services leader with significant investment operations',
    employees: [
      {
        id: '34',
        name: 'Scott Sleyster',
        title: 'Executive Vice President, Chief Investment Officer',
        email: 'scott.sleyster@prudential.com',
        phone: '+1 (973) 802-6000',
        department: 'Investment Office',
        isPrimary: true,
        notes: 'CIO for Prudential Financial'
      },
      {
        id: '35',
        name: 'Timothy Schmidt',
        title: 'Managing Director, Private Markets',
        email: 'timothy.schmidt@prudential.com',
        phone: '+1 (973) 802-6001',
        department: 'Private Markets',
        isPrimary: false,
        notes: 'Oversees private equity and credit investments'
      },
      {
        id: '36',
        name: 'Jennifer Walsh',
        title: 'Senior Director, Alternative Credit',
        email: 'jennifer.walsh@prudential.com',
        phone: '+1 (973) 802-6002',
        department: 'Credit',
        isPrimary: false,
        notes: 'Manages alternative credit strategies'
      },
      {
        id: '37',
        name: 'Robert Chen',
        title: 'Director, Direct Lending',
        email: 'robert.chen@prudential.com',
        phone: '+1 (973) 802-6003',
        department: 'Credit',
        isPrimary: false,
        notes: 'Focuses on direct lending and private debt'
      }
    ],
    consultantRelationships: [],
    openOpportunities: 6,
    totalOpportunityValue: 2100000000,
    lastMeeting: new Date('2024-01-17'),
    nextMeeting: new Date('2024-03-01'),
    status: 'active',
    tags: ['insurance', 'global', 'large scale'],
    notes: 'Major insurance company with substantial alternative investment appetite.',
    founded: 1875,
    investmentFocus: ['Private Credit', 'Real Estate', 'Infrastructure', 'Private Equity'],
    geographicFocus: ['Global'],
    createdAt: new Date('2023-10-01'),
    updatedAt: new Date('2024-01-17')
  }
];

export default function Organizations() {
  const { id } = useParams<{ id: string }>();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [_selectedOrg, _setSelectedOrg] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  // If we have an ID in the URL, show the detail view
  if (id) {
    const organization = mockOrganizations.find(org => org.id === id);
    
    if (!organization) {
      return (
        <div className="min-h-full bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Organization Not Found</h2>
            <p className="text-slate-600 mb-4">The requested organization could not be found.</p>
            <Link to="/organizations" className="btn-primary">
              Back to Organizations
            </Link>
          </div>
        </div>
      );
    }

    const getRelationshipColor = (type: string) => {
      switch (type) {
        case 'general':
          return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'private_debt':
          return 'bg-green-100 text-green-800 border-green-200';
        case 'hedge_fund':
          return 'bg-purple-100 text-purple-800 border-purple-200';
        case 'real_estate':
          return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'infrastructure':
          return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        default:
          return 'bg-gray-100 text-gray-800 border-gray-200';
      }
    };

    const getRelationshipTypeColor = (relationship: string) => {
      switch (relationship) {
        case 'advisory':
          return 'bg-blue-50 text-blue-700';
        case 'discretionary':
          return 'bg-green-50 text-green-700';
        default:
          return 'bg-gray-50 text-gray-700';
      }
    };

    const renderOverviewTab = () => (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Organization Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Organization Details</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-slate-600 mb-1">Description</h4>
                <p className="text-slate-900">{organization.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-slate-600 mb-1">Website</h4>
                  <a 
                    href={`https://${organization.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    {organization.website}
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-600 mb-1">Status</h4>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    organization.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : organization.status === 'prospect'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {organization.status}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-slate-600 mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {organization.tags.map((tag, index) => (
                    <span key={index} className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-slate-600 mb-1">Notes</h4>
                <p className="text-slate-900">{organization.notes}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-slate-600 mb-2">Investment Focus</h4>
                  <div className="space-y-1">
                    {organization.investmentFocus.map((focus, index) => (
                      <div key={index} className="text-sm text-slate-900">• {focus}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-600 mb-2">Geographic Focus</h4>
                  <div className="space-y-1">
                    {organization.geographicFocus.map((geo, index) => (
                      <div key={index} className="text-sm text-slate-900">• {geo}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Consultant Relationships */}
          {organization.consultantRelationships && organization.consultantRelationships.length > 0 && (
            <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Consultant Relationships</h3>
              <div className="space-y-4">
                {organization.consultantRelationships.map((rel, index) => {
                  const consultant = mockOrganizations.find(org => org.id === rel.consultantId);
                  return (
                    <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">{consultant?.name}</h4>
                          <p className="text-sm text-slate-500">Consultant</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getRelationshipColor(rel.type)}`}>
                          {rel.type.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRelationshipTypeColor(rel.relationship)}`}>
                          {rel.relationship}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              {organization.aum > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">AUM</span>
                  <span className="font-medium text-slate-900">{formatCurrency(organization.aum)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-600">Open Opportunities</span>
                <span className="font-medium text-slate-900">{organization.openOpportunities}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Pipeline Value</span>
                <span className="font-medium text-slate-900">{formatCurrency(organization.totalOpportunityValue)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Employees</span>
                <span className="font-medium text-slate-900">{organization.employees.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Last Meeting</span>
                <span className="font-medium text-slate-900">{formatDate(organization.lastMeeting)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Next Meeting</span>
                <span className="font-medium text-slate-900">{formatDate(organization.nextMeeting)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Last Updated</span>
                <span className="font-medium text-slate-900">{formatDate(organization.updatedAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    const renderEmployeesTab = () => (
      <div className="bg-white rounded-lg shadow-card border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Employees</h3>
          <p className="text-sm text-slate-600 mt-1">Key contacts and decision makers</p>
        </div>
        <div className="divide-y divide-slate-200">
          {organization.employees.map((employee) => (
            <div key={employee.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-lg font-semibold text-slate-900">{employee.name}</h4>
                      {employee.isPrimary && (
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gold-100 text-gold-800 border border-gold-200">
                          Primary Contact
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600 mb-1">{employee.title}</p>
                    <p className="text-sm text-slate-500 mb-3">{employee.department}</p>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <a href={`mailto:${employee.email}`} className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                        <Mail className="w-4 h-4 mr-1" />
                        {employee.email}
                      </a>
                      <a href={`tel:${employee.phone}`} className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                        <Phone className="w-4 h-4 mr-1" />
                        {employee.phone}
                      </a>
                    </div>
                    
                    {employee.notes && (
                      <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{employee.notes}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );

    const renderRelationshipsTab = () => (
      <div className="space-y-6">
        {/* Consultant Relationships */}
        {organization.consultantRelationships && organization.consultantRelationships.length > 0 && (
          <div className="bg-white rounded-lg shadow-card border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900">Consultant Relationships</h3>
              <p className="text-sm text-slate-600 mt-1">External consultants advising this organization</p>
            </div>
            <div className="divide-y divide-slate-200">
              {organization.consultantRelationships.map((rel, index) => {
                const consultant = mockOrganizations.find(org => org.id === rel.consultantId);
                return (
                  <div key={index} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-slate-900">{consultant?.name}</h4>
                          <p className="text-slate-600 mb-2">Consultant</p>
                          <div className="flex items-center space-x-2 mb-3">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getRelationshipColor(rel.type)}`}>
                              {rel.type.replace('_', ' ')}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRelationshipTypeColor(rel.relationship)}`}>
                              {rel.relationship}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              rel.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {rel.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">
                            Started: {formatDate(rel.startDate)}
                          </p>
                          {rel.notes && (
                            <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{rel.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link 
                          to={`/organizations/${consultant?.id}`}
                          className="p-2 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Client Relationships (for consultants) */}
        {organization.isConsultant && organization.clientRelationships && organization.clientRelationships.length > 0 && (
          <div className="bg-white rounded-lg shadow-card border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900">Client Relationships</h3>
              <p className="text-sm text-slate-600 mt-1">Organizations this consultant advises</p>
            </div>
            <div className="divide-y divide-slate-200">
              {organization.clientRelationships.map((rel, index) => {
                const client = mockOrganizations.find(org => org.id === rel.clientId);
                return (
                  <div key={index} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-slate-900">{client?.name}</h4>
                          <p className="text-slate-600 mb-2">{client?.type}</p>
                          <div className="flex items-center space-x-2 mb-3">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getRelationshipColor(rel.type)}`}>
                              {rel.type.replace('_', ' ')}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRelationshipTypeColor(rel.relationship)}`}>
                              {rel.relationship}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              rel.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {rel.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">
                            Started: {formatDate(rel.startDate)}
                          </p>
                          {rel.notes && (
                            <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{rel.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link 
                          to={`/organizations/${client?.id}`}
                          className="p-2 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );

    const renderOpportunitiesTab = () => (
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <div className="text-center py-12">
          <Target className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Opportunities</h3>
          <p className="text-slate-600 mb-4">
            {organization.openOpportunities} open opportunities worth {formatCurrency(organization.totalOpportunityValue)}
          </p>
          <p className="text-sm text-slate-500">
            Detailed opportunity tracking coming soon. This will show all active opportunities, pipeline stages, and deal progress.
          </p>
        </div>
      </div>
    );

    const renderActivitiesTab = () => (
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <div className="text-center py-12">
          <Activity className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Activities</h3>
          <p className="text-slate-600 mb-4">
            Last meeting: {formatDate(organization.lastMeeting)}
          </p>
          <p className="text-slate-600 mb-4">
            Next meeting: {formatDate(organization.nextMeeting)}
          </p>
          <p className="text-sm text-slate-500">
            Detailed activity tracking coming soon. This will show all meetings, calls, emails, and other interactions.
          </p>
        </div>
      </div>
    );

    return (
      <div className="min-h-full bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/organizations" className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{organization.name}</h1>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-slate-600 capitalize">{organization.type.replace('_', ' ')}</span>
                  <span className="text-slate-400">•</span>
                  <div className="flex items-center text-slate-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    {organization.headquarters}
                  </div>
                  {organization.aum > 0 && (
                    <>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-600">{formatCurrency(organization.aum)} AUM</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="btn-secondary">Edit Organization</button>
              <button className="btn-primary">Schedule Meeting</button>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 border-b border-slate-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview', icon: Building2 },
                { id: 'opportunities', name: 'Opportunities', icon: Target },
                { id: 'relationships', name: 'Relationships', icon: Users },
                { id: 'employees', name: 'Employees', icon: User },
                { id: 'activities', name: 'Activities', icon: Activity },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && renderOverviewTab()}
          {activeTab === 'opportunities' && renderOpportunitiesTab()}
          {activeTab === 'relationships' && renderRelationshipsTab()}
          {activeTab === 'employees' && renderEmployeesTab()}
          {activeTab === 'activities' && renderActivitiesTab()}
        </div>
      </div>
    );
  }
  // Main organizations list view
  const filteredOrganizations = mockOrganizations.filter(org => {
    const matchesSearch = 
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.headquarters.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all' || org.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || org.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalAUM = mockOrganizations.reduce((sum, org) => sum + org.aum, 0);
  const totalPipelineValue = mockOrganizations.reduce((sum, org) => sum + org.totalOpportunityValue, 0);
  const activeRelationships = mockOrganizations.filter(org => org.status === 'active').length;

  return (
    <div className="min-h-full bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Organizations</h1>
            <p className="text-slate-600 mt-1">Manage institutional relationships and track key contacts</p>
          </div>
          <button className="btn-primary flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add Organization
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Organizations</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{mockOrganizations.length}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total AUM</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(totalAUM)}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Relationships</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{activeRelationships}</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Pipeline Value</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(totalPipelineValue)}</p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search organizations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <div className="flex items-center space-x-3">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="input-field w-auto"
              >
                <option value="all">All Types</option>
                <option value="pension">Pension Funds</option>
                <option value="endowment">Endowments</option>
                <option value="family_office">Family Offices</option>
                <option value="insurance">Insurance</option>
                <option value="consultant">Consultants</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input-field w-auto"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="prospect">Prospect</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Organizations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredOrganizations.map((org) => (
            <Link
              key={org.id}
              to={`/organizations/${org.id}`}
              className="bg-white rounded-lg shadow-card border border-slate-200 p-6 hover:shadow-elevated transition-shadow duration-200 block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">{org.name}</h3>
                  <p className="text-sm text-slate-500 capitalize">{org.type.replace('_', ' ')}</p>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  org.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : org.status === 'prospect'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {org.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-slate-600">
                  <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                  <span>{org.headquarters}</span>
                </div>
                {org.aum > 0 && (
                  <div className="flex items-center text-sm text-slate-600">
                    <DollarSign className="w-4 h-4 mr-2 text-slate-400" />
                    <span>{formatCurrency(org.aum)} AUM</span>
                  </div>
                )}
                <div className="flex items-center text-sm text-slate-600">
                  <Users className="w-4 h-4 mr-2 text-slate-400" />
                  <span>{org.employees.length} contacts</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <Globe className="w-4 h-4 mr-2 text-slate-400" />
                  <span className="truncate">{org.website}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-slate-600">Pipeline: </span>
                    <span className="font-medium text-slate-900">{formatCurrency(org.totalOpportunityValue)}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600">{org.openOpportunities} opportunities</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-sm text-slate-500">
                    Last meeting: {formatDate(org.lastMeeting)}
                  </div>
                </div>
              </div>

              {/* Relationship Preview */}
              {org.consultantRelationships && org.consultantRelationships.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200">
                  <div className="text-xs text-slate-500 mb-2">Consultant Relationships:</div>
                  <div className="flex flex-wrap gap-1">
                    {org.consultantRelationships.slice(0, 2).map((rel, index) => {
                      const consultant = mockOrganizations.find(c => c.id === rel.consultantId);
                      return (
                        <span key={index} className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                          {consultant?.name}
                        </span>
                      );
                    })}
                    {org.consultantRelationships.length > 2 && (
                      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-600">
                        +{org.consultantRelationships.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Tags Preview */}
              {org.tags && org.tags.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200">
                  <div className="flex flex-wrap gap-1">
                    {org.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-600">
                        {tag}
                      </span>
                    ))}
                    {org.tags.length > 3 && (
                      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-600">
                        +{org.tags.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </Link>
          ))}
        </div>

        {filteredOrganizations.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-card border border-slate-200">
            <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No organizations found</h3>
            <p className="text-slate-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}