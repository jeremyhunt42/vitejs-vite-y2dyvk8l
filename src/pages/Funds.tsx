import { Plus, Users, DollarSign, Target, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../lib/utils';

const mockFunds = [
  {
    id: '1',
    name: 'Credit Opportunities Fund IV',
    strategy: 'Opportunistic Credit',
    aum: 850000000,
    vintage: 2024,
    status: 'fundraising',
    targetSize: 1500000000,
    minimumInvestment: 25000000,
    managementFee: 2.0,
    carriedInterest: 20,
    investorCount: 12,
    commitments: 850000000,
    firstClose: new Date('2024-01-15'),
    finalClose: new Date('2024-06-30'),
    description: 'Opportunistic credit strategy targeting dislocated and special situation investments across the capital structure.',
    keyTerms: {
      investmentPeriod: '4 years',
      fundLife: '7 years + 2 year extensions',
      geography: 'North America, Europe',
      sectorFocus: 'Diversified'
    }
  },
  {
    id: '2',
    name: 'Long/Short Credit Fund III',
    strategy: 'Long/Short Credit',
    aum: 1200000000,
    vintage: 2023,
    status: 'investing',
    targetSize: 1200000000,
    minimumInvestment: 10000000,
    managementFee: 2.0,
    carriedInterest: 20,
    investorCount: 28,
    commitments: 1200000000,
    firstClose: new Date('2023-03-15'),
    finalClose: new Date('2023-09-30'),
    description: 'Liquid credit strategy employing long and short positions across corporate credit markets.',
    keyTerms: {
      investmentPeriod: 'Evergreen',
      fundLife: 'Evergreen',
      geography: 'Global',
      sectorFocus: 'Corporate Credit'
    }
  },
  {
    id: '3',
    name: 'Private Credit SMA Platform',
    strategy: 'Direct Lending',
    aum: 2800000000,
    vintage: 2022,
    status: 'investing',
    targetSize: 5000000000,
    minimumInvestment: 100000000,
    managementFee: 1.5,
    carriedInterest: 15,
    investorCount: 8,
    commitments: 2800000000,
    firstClose: new Date('2022-06-01'),
    finalClose: new Date('2022-12-31'),
    description: 'Separately managed account platform focused on middle-market direct lending.',
    keyTerms: {
      investmentPeriod: '5 years',
      fundLife: '8 years + 2 year extensions',
      geography: 'North America',
      sectorFocus: 'Middle Market'
    }
  },
  {
    id: '4',
    name: 'Distressed Credit Fund II',
    strategy: 'Distressed Credit',
    aum: 650000000,
    vintage: 2023,
    status: 'investing',
    targetSize: 750000000,
    minimumInvestment: 15000000,
    managementFee: 2.0,
    carriedInterest: 20,
    investorCount: 18,
    commitments: 650000000,
    firstClose: new Date('2023-01-15'),
    finalClose: new Date('2023-07-31'),
    description: 'Distressed and special situations credit strategy targeting stressed and distressed opportunities.',
    keyTerms: {
      investmentPeriod: '4 years',
      fundLife: '7 years + 2 year extensions',
      geography: 'North America, Europe',
      sectorFocus: 'Distressed/Special Situations'
    }
  },
  {
    id: '5',
    name: 'High Yield Credit Fund II',
    strategy: 'High Yield',
    aum: 950000000,
    vintage: 2023,
    status: 'investing',
    targetSize: 1000000000,
    minimumInvestment: 5000000,
    managementFee: 1.75,
    carriedInterest: 20,
    investorCount: 35,
    commitments: 950000000,
    firstClose: new Date('2023-02-01'),
    finalClose: new Date('2023-08-15'),
    description: 'High yield corporate credit strategy focused on BB/B rated securities.',
    keyTerms: {
      investmentPeriod: 'Evergreen',
      fundLife: 'Evergreen',
      geography: 'North America',
      sectorFocus: 'High Yield Corporate'
    }
  },
  {
    id: '6',
    name: 'Multi-Strategy Credit Fund I',
    strategy: 'Multi-Strategy',
    aum: 1800000000,
    vintage: 2022,
    status: 'harvesting',
    targetSize: 2000000000,
    minimumInvestment: 20000000,
    managementFee: 2.0,
    carriedInterest: 20,
    investorCount: 22,
    commitments: 1800000000,
    firstClose: new Date('2022-04-01'),
    finalClose: new Date('2022-10-31'),
    description: 'Multi-strategy credit approach combining direct lending, distressed, and liquid credit strategies.',
    keyTerms: {
      investmentPeriod: '5 years',
      fundLife: '8 years + 2 year extensions',
      geography: 'Global',
      sectorFocus: 'Diversified Credit'
    }
  },
  {
    id: '7',
    name: 'European Credit Opportunities Fund',
    strategy: 'Opportunistic Credit',
    aum: 0,
    vintage: 2024,
    status: 'fundraising',
    targetSize: 800000000,
    minimumInvestment: 20000000,
    managementFee: 2.0,
    carriedInterest: 20,
    investorCount: 0,
    commitments: 0,
    firstClose: new Date('2024-04-01'),
    finalClose: new Date('2024-12-31'),
    description: 'European-focused opportunistic credit strategy targeting market dislocations.',
    keyTerms: {
      investmentPeriod: '4 years',
      fundLife: '7 years + 2 year extensions',
      geography: 'Europe',
      sectorFocus: 'Opportunistic Credit'
    }
  },
  {
    id: '8',
    name: 'Infrastructure Credit Fund I',
    strategy: 'Infrastructure Credit',
    aum: 0,
    vintage: 2024,
    status: 'fundraising',
    targetSize: 1200000000,
    minimumInvestment: 25000000,
    managementFee: 1.75,
    carriedInterest: 15,
    investorCount: 0,
    commitments: 0,
    firstClose: new Date('2024-06-01'),
    finalClose: new Date('2025-03-31'),
    description: 'Infrastructure credit strategy focused on core infrastructure debt investments.',
    keyTerms: {
      investmentPeriod: '5 years',
      fundLife: '12 years + 2 year extensions',
      geography: 'North America',
      sectorFocus: 'Infrastructure'
    }
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'fundraising':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'investing':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'harvesting':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'closed':
      return 'bg-gray-100 text-gray-800 border-gray-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export default function Funds() {
  return (
    <div className="min-h-full bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Funds</h1>
            <p className="text-slate-600 mt-1">Manage fund offerings and track fundraising progress</p>
          </div>
          <button className="btn-primary flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Create Fund
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total AUM</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {formatCurrency(mockFunds.reduce((sum, fund) => sum + fund.aum, 0))}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Funds</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {mockFunds.filter(f => f.status !== 'closed').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Fundraising</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {mockFunds.filter(f => f.status === 'fundraising').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Investors</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {mockFunds.reduce((sum, fund) => sum + fund.investorCount, 0)}
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Funds Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockFunds.map((fund) => (
            <Link 
              key={fund.id} 
              to={`/funds/${fund.id}`}
              className="bg-white rounded-lg shadow-card border border-slate-200 p-6 hover:shadow-elevated transition-shadow duration-200 block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    {fund.name}
                  </h3>
                  <p className="text-sm text-slate-500">{fund.strategy}</p>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(fund.status)}`}>
                  {fund.status}
                </span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center text-slate-600 mb-1">
                      <DollarSign className="w-4 h-4 mr-1" />
                      <span className="text-sm">
                        {fund.status === 'fundraising' ? 'Raised' : 'AUM'}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">
                      {formatCurrency(fund.status === 'fundraising' ? fund.commitments : fund.aum)}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center text-slate-600 mb-1">
                      <Target className="w-4 h-4 mr-1" />
                      <span className="text-sm">Target</span>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">
                      {formatCurrency(fund.targetSize)}
                    </p>
                  </div>
                </div>

                {/* Progress Bar for Fundraising Funds */}
                {fund.status === 'fundraising' && (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-600">Progress</span>
                      <span className="text-sm font-medium text-slate-900">
                        {Math.round((fund.commitments / fund.targetSize) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((fund.commitments / fund.targetSize) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Vintage:</span>
                    <span className="font-medium">{fund.vintage}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Min Investment:</span>
                    <span className="font-medium">{formatCurrency(fund.minimumInvestment)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Management Fee:</span>
                    <span className="font-medium">{fund.managementFee}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Carried Interest:</span>
                    <span className="font-medium">{fund.carriedInterest}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <div className="flex items-center text-sm text-slate-600">
                    <Users className="w-4 h-4 mr-1" />
                    {fund.investorCount} investors
                  </div>
                  {fund.status === 'fundraising' && (
                    <div className="text-sm">
                      <span className="text-slate-600">Final Close: </span>
                      <span className="font-medium">{formatDate(fund.finalClose)}</span>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}