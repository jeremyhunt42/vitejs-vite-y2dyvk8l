import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Target, Award } from 'lucide-react';
import { formatCurrency, formatDate } from '../lib/utils';

const mockFundDetails = {
  '1': {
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
    performance: {
      netIRR: 12.8,
      grossIRR: 15.2,
      netMultiple: 1.34,
      grossMultiple: 1.42,
      dpi: 0.28,
      rvpi: 1.06,
      tvpi: 1.34,
      quarterlyReturns: [
        { quarter: 'Q1 2024', netReturn: 3.2, grossReturn: 3.8 },
        { quarter: 'Q4 2023', netReturn: 2.8, grossReturn: 3.4 },
        { quarter: 'Q3 2023', netReturn: 4.1, grossReturn: 4.9 },
        { quarter: 'Q2 2023', netReturn: 2.5, grossReturn: 3.1 },
      ]
    },
    investors: [
      {
        id: '1',
        name: 'Blackstone Capital',
        commitment: 250000000,
        called: 125000000,
        distributed: 35000000,
        nav: 98000000,
        netIRR: 13.2,
        netMultiple: 1.36,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: true,
        anchorBenefits: ['Reduced management fee: 1.75%', 'Advisory board seat', 'Co-investment rights'],
        investmentDate: new Date('2024-01-15'),
        lastDistribution: new Date('2024-03-15'),
        status: 'active'
      },
      {
        id: '2',
        name: 'Apollo Investment Partners',
        commitment: 150000000,
        called: 75000000,
        distributed: 18000000,
        nav: 62000000,
        netIRR: 12.5,
        netMultiple: 1.33,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        anchorBenefits: [],
        investmentDate: new Date('2024-02-01'),
        lastDistribution: new Date('2024-03-15'),
        status: 'active'
      },
      {
        id: '3',
        name: 'Vista Equity Partners',
        commitment: 100000000,
        called: 50000000,
        distributed: 12000000,
        nav: 41000000,
        netIRR: 12.1,
        netMultiple: 1.32,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        anchorBenefits: [],
        investmentDate: new Date('2024-02-15'),
        lastDistribution: new Date('2024-03-15'),
        status: 'active'
      },
      {
        id: '4',
        name: 'Pension Fund ABC',
        commitment: 75000000,
        called: 37500000,
        distributed: 9000000,
        nav: 31000000,
        netIRR: 11.8,
        netMultiple: 1.31,
        managementFee: 1.85,
        carriedInterest: 18,
        anchorInvestor: true,
        anchorBenefits: ['Reduced management fee: 1.85%', 'Reduced carry: 18%', 'Most favored nation clause'],
        investmentDate: new Date('2024-01-30'),
        lastDistribution: new Date('2024-03-15'),
        status: 'active'
      },
      {
        id: '5',
        name: 'University Endowment',
        commitment: 50000000,
        called: 25000000,
        distributed: 6000000,
        nav: 20500000,
        netIRR: 11.5,
        netMultiple: 1.30,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        anchorBenefits: [],
        investmentDate: new Date('2024-03-01'),
        lastDistribution: new Date('2024-03-15'),
        status: 'active'
      }
    ],
    keyMetrics: {
      totalCommitments: 850000000,
      totalCalled: 425000000,
      totalDistributed: 106000000,
      totalNAV: 351500000,
      callRate: 50.0,
      distributionRate: 12.5
    },
    portfolioComposition: [
      { sector: 'Technology', allocation: 28, value: 98280000 },
      { sector: 'Healthcare', allocation: 22, value: 77330000 },
      { sector: 'Financial Services', allocation: 18, value: 63270000 },
      { sector: 'Consumer', allocation: 15, value: 52725000 },
      { sector: 'Industrial', allocation: 10, value: 35150000 },
      { sector: 'Energy', allocation: 7, value: 24605000 }
    ]
  }
};

export default function FundDetail() {
  const { id } = useParams<{ id: string }>();
  const fund = mockFundDetails[id as keyof typeof mockFundDetails];

  if (!fund) {
    return (
      <div className="min-h-full bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Fund Not Found</h2>
          <p className="text-slate-600 mb-4">The requested fund could not be found.</p>
          <Link to="/funds" className="btn-primary">
            Back to Funds
          </Link>
        </div>
      </div>
    );
  }

  const getPerformanceColor = (value: number, threshold: number = 0) => {
    return value >= threshold ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="min-h-full bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/funds" className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-slate-600" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{fund.name}</h1>
              <p className="text-slate-600 mt-1">{fund.strategy} • Vintage {fund.vintage}</p>
            </div>
          </div>
          <div className="flex space-x-3">
            <button className="btn-secondary">Download Report</button>
            <button className="btn-primary">Investor Portal</button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Fund Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Commitments</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {formatCurrency(fund.keyMetrics.totalCommitments)}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Net IRR</p>
                <p className={`text-2xl font-bold mt-1 ${getPerformanceColor(fund.performance.netIRR, 10)}`}>
                  {fund.performance.netIRR}%
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Net Multiple</p>
                <p className={`text-2xl font-bold mt-1 ${getPerformanceColor(fund.performance.netMultiple, 1.2)}`}>
                  {fund.performance.netMultiple}x
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Investors</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {fund.investorCount}
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Key Performance Metrics</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600">Gross IRR</p>
                  <p className={`text-xl font-bold ${getPerformanceColor(fund.performance.grossIRR, 12)}`}>
                    {fund.performance.grossIRR}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Gross Multiple</p>
                  <p className={`text-xl font-bold ${getPerformanceColor(fund.performance.grossMultiple, 1.3)}`}>
                    {fund.performance.grossMultiple}x
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">DPI</p>
                  <p className="text-xl font-bold text-slate-900">{fund.performance.dpi}x</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600">RVPI</p>
                  <p className="text-xl font-bold text-slate-900">{fund.performance.rvpi}x</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">TVPI</p>
                  <p className="text-xl font-bold text-slate-900">{fund.performance.tvpi}x</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Call Rate</p>
                  <p className="text-xl font-bold text-slate-900">{fund.keyMetrics.callRate}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Portfolio Composition</h3>
            <div className="space-y-4">
              {fund.portfolioComposition.map((sector, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-slate-900">{sector.sector}</span>
                      <span className="text-sm text-slate-600">{sector.allocation}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${sector.allocation}%` }}
                      />
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-sm font-medium text-slate-900">
                      {formatCurrency(sector.value)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Investor Performance Table */}
        <div className="bg-white rounded-lg shadow-card border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">Investor Performance</h3>
            <p className="text-sm text-slate-600 mt-1">Individual investor metrics and fee structures</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Investor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Commitment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Called / NAV
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Distributed
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Net IRR
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Net Multiple
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Fee Structure
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {fund.investors.map((investor) => (
                  <tr key={investor.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="flex items-center">
                          <div className="text-sm font-medium text-slate-900">
                            {investor.name}
                          </div>
                          {investor.anchorInvestor && (
                            <span className="ml-2 inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gold-100 text-gold-800 border border-gold-200">
                              <Award className="w-3 h-3 mr-1" />
                              Anchor
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-slate-500">
                          Invested: {formatDate(investor.investmentDate)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">
                      {formatCurrency(investor.commitment)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="font-medium text-slate-900">
                          {formatCurrency(investor.called)}
                        </div>
                        <div className="text-slate-500">
                          NAV: {formatCurrency(investor.nav)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">
                      {formatCurrency(investor.distributed)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium ${getPerformanceColor(investor.netIRR, 10)}`}>
                        {investor.netIRR}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium ${getPerformanceColor(investor.netMultiple, 1.2)}`}>
                        {investor.netMultiple}x
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="text-slate-900">
                          Mgmt: {investor.managementFee}% | Carry: {investor.carriedInterest}%
                        </div>
                        {investor.anchorBenefits.length > 0 && (
                          <div className="text-xs text-slate-500 mt-1">
                            {investor.anchorBenefits.slice(0, 1).map((benefit, idx) => (
                              <div key={idx}>{benefit}</div>
                            ))}
                            {investor.anchorBenefits.length > 1 && (
                              <div className="text-blue-600 cursor-pointer hover:underline">
                                +{investor.anchorBenefits.length - 1} more benefits
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        investor.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {investor.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quarterly Performance */}
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Quarterly Performance</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 text-sm font-medium text-slate-600">Quarter</th>
                  <th className="text-right py-3 text-sm font-medium text-slate-600">Net Return</th>
                  <th className="text-right py-3 text-sm font-medium text-slate-600">Gross Return</th>
                  <th className="text-right py-3 text-sm font-medium text-slate-600">Benchmark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fund.performance.quarterlyReturns.map((quarter, index) => (
                  <tr key={index}>
                    <td className="py-3 text-sm font-medium text-slate-900">{quarter.quarter}</td>
                    <td className={`py-3 text-sm font-medium text-right ${getPerformanceColor(quarter.netReturn, 2)}`}>
                      {quarter.netReturn > 0 ? '+' : ''}{quarter.netReturn}%
                    </td>
                    <td className={`py-3 text-sm font-medium text-right ${getPerformanceColor(quarter.grossReturn, 2.5)}`}>
                      {quarter.grossReturn > 0 ? '+' : ''}{quarter.grossReturn}%
                    </td>
                    <td className="py-3 text-sm text-slate-600 text-right">+2.1%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}