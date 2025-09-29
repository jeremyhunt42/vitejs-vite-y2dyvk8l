import StatsCard from '../components/Dashboard/StatsCard';
import RecentActivities from '../components/Dashboard/RecentActivities';
import PipelineChart from '../components/Dashboard/PipelineChart';
import AddContactModal from '../components/Modals/AddContactModal';
import { Users, TrendingUp, Target, DollarSign, Plus, Download, ListFilter as Filter } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency, formatDate } from '../lib/utils';

// Mock data for fundraising metrics by rep
const fundraisingData = {
  Jeremy: {
    totalPipeline: 2850000000,
    weightedPipeline: 1425000000,
    opportunities: 28,
    avgProbability: 52,
    topOpportunities: [
      { investor: 'Vista Equity Partners', product: 'Private Credit SMA Platform', amount: 600000000, probability: 90 },
      { investor: 'Apollo Investment Partners', product: 'Private Credit SMA Platform', amount: 500000000, probability: 100 },
      { investor: 'Blackstone Capital', product: 'Credit Opportunities Fund IV', amount: 250000000, probability: 100 }
    ]
  },
  Sarah: {
    totalPipeline: 2100000000,
    weightedPipeline: 945000000,
    opportunities: 22,
    avgProbability: 45,
    topOpportunities: [
      { investor: 'Lone Star Funds', product: 'High Yield Credit Fund II', amount: 275000000, probability: 100 },
      { investor: 'Two Sigma Investments', product: 'High Yield Credit Fund II', amount: 150000000, probability: 100 },
      { investor: 'Bridgewater Associates', product: 'Long/Short Credit Fund III', amount: 125000000, probability: 65 }
    ]
  },
  Michael: {
    totalPipeline: 1950000000,
    weightedPipeline: 877500000,
    opportunities: 25,
    avgProbability: 48,
    topOpportunities: [
      { investor: 'Centerbridge Partners', product: 'Multi-Strategy Credit Fund I', amount: 400000000, probability: 100 },
      { investor: 'Renaissance Technologies', product: 'Multi-Strategy Credit Fund I', amount: 200000000, probability: 100 },
      { investor: 'Advent International', product: 'Distressed Credit Fund II', amount: 300000000, probability: 50 }
    ]
  },
  Lisa: {
    totalPipeline: 1750000000,
    weightedPipeline: 787500000,
    opportunities: 20,
    avgProbability: 43,
    topOpportunities: [
      { investor: 'Millennium Management', product: 'Credit Opportunities Fund IV', amount: 300000000, probability: 95 },
      { investor: 'Starwood Capital', product: 'Credit Opportunities Fund IV', amount: 225000000, probability: 85 },
      { investor: 'Silver Lake Partners', product: 'Credit Opportunities Fund IV', amount: 180000000, probability: 100 }
    ]
  }
};

const fundRaisingProgress = [
  {
    fund: 'Credit Opportunities Fund IV',
    target: 1500000000,
    raised: 850000000,
    investors: 12,
    finalClose: new Date('2024-06-30'),
    status: 'fundraising'
  },
  {
    fund: 'European Credit Opportunities Fund',
    target: 800000000,
    raised: 0,
    investors: 0,
    finalClose: new Date('2024-12-31'),
    status: 'fundraising'
  },
  {
    fund: 'Infrastructure Credit Fund I',
    target: 1200000000,
    raised: 0,
    investors: 0,
    finalClose: new Date('2025-03-31'),
    status: 'fundraising'
  }
];

export default function Dashboard() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedRep, setSelectedRep] = useState<string>('all');

  const handleAddContact = (contact: any) => {
    console.log('New contact added:', contact);
  };

  const reps = Object.keys(fundraisingData);
  const currentRepData = selectedRep === 'all' 
    ? {
        totalPipeline: Object.values(fundraisingData).reduce((sum, rep) => sum + rep.totalPipeline, 0),
        weightedPipeline: Object.values(fundraisingData).reduce((sum, rep) => sum + rep.weightedPipeline, 0),
        opportunities: Object.values(fundraisingData).reduce((sum, rep) => sum + rep.opportunities, 0),
        avgProbability: Math.round(Object.values(fundraisingData).reduce((sum, rep) => sum + rep.avgProbability, 0) / reps.length)
      }
    : fundraisingData[selectedRep as keyof typeof fundraisingData];

  return (
    <div className="min-h-full bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="page-header">
          <div>
            <h1 className="page-title">Fundraising Dashboard</h1>
            <p className="text-slate-600 mt-1">Track fundraising progress and pipeline performance across all representatives.</p>
          </div>
          <div className="flex space-x-3">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={selectedRep}
                onChange={(e) => setSelectedRep(e.target.value)}
                className="input-field w-auto"
              >
                <option value="all">All Representatives</option>
                {reps.map((rep) => (
                  <option key={rep} value={rep}>{rep}</option>
                ))}
              </select>
            </div>
            <button className="btn-secondary flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </button>
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="btn-primary flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Contact
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Pipeline Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatsCard
            title="Total Pipeline"
            value={currentRepData.totalPipeline}
            change={12.5}
            changeType="increase"
            icon={DollarSign}
            format="currency"
          />
          <StatsCard
            title="Weighted Pipeline"
            value={currentRepData.weightedPipeline}
            change={8.2}
            changeType="increase"
            icon={Target}
            format="currency"
          />
          <StatsCard
            title="Active Opportunities"
            value={currentRepData.opportunities}
            change={15.3}
            changeType="increase"
            icon={TrendingUp}
          />
          <StatsCard
            title="Avg Probability"
            value={currentRepData.avgProbability}
            change={5.7}
            changeType="increase"
            icon={Users}
            format="percentage"
          />
        </div>

        {/* Fund Raising Progress */}
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Active Fundraising</h3>
          <div className="space-y-6">
            {fundRaisingProgress.map((fund, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-slate-900">{fund.fund}</h4>
                    <p className="text-sm text-slate-600">
                      Target: {formatCurrency(fund.target)} • Final Close: {formatDate(fund.finalClose)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-slate-900">
                      {formatCurrency(fund.raised)}
                    </p>
                    <p className="text-sm text-slate-600">
                      {fund.investors} investors
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Progress</span>
                    <span className="text-sm font-medium text-slate-900">
                      {fund.target > 0 ? Math.round((fund.raised / fund.target) * 100) : 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${fund.target > 0 ? Math.min((fund.raised / fund.target) * 100, 100) : 0}%` 
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Representative Performance & Top Opportunities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Representative Performance */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-6">Rep Performance</h3>
              <div className="space-y-4">
                {reps.map((rep) => {
                  const repData = fundraisingData[rep as keyof typeof fundraisingData];
                  return (
                    <div 
                      key={rep} 
                      className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                        selectedRep === rep 
                          ? 'border-brand-300 bg-brand-50' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                      onClick={() => setSelectedRep(rep)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-slate-900">{rep}</h4>
                        <span className="text-sm text-slate-600">{repData.opportunities} opps</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Pipeline:</span>
                          <span className="font-medium">{formatCurrency(repData.totalPipeline)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Weighted:</span>
                          <span className="font-medium">{formatCurrency(repData.weightedPipeline)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Avg Prob:</span>
                          <span className="font-medium">{repData.avgProbability}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Top Opportunities */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  Top Opportunities {selectedRep !== 'all' && `- ${selectedRep}`}
                </h3>
              </div>
              
              <div className="space-y-4">
                {selectedRep === 'all' ? (
                  // Show top opportunities across all reps
                  Object.entries(fundraisingData).map(([rep, data]) => (
                    <div key={rep} className="border border-slate-200 rounded-lg p-4">
                      <h4 className="font-semibold text-slate-900 mb-3">{rep}</h4>
                      <div className="space-y-2">
                        {data.topOpportunities.slice(0, 2).map((opp, index) => (
                          <div key={index} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0">
                            <div className="flex-1">
                              <p className="font-medium text-slate-900">{opp.investor}</p>
                              <p className="text-sm text-slate-600">{opp.product}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-slate-900">{formatCurrency(opp.amount)}</p>
                              <p className="text-sm text-slate-600">{opp.probability}% prob</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  // Show detailed opportunities for selected rep
                  fundraisingData[selectedRep as keyof typeof fundraisingData]?.topOpportunities.map((opp, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{opp.investor}</p>
                        <p className="text-sm text-slate-600">{opp.product}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-slate-900">{formatCurrency(opp.amount)}</p>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            opp.probability >= 75 ? 'bg-green-100 text-green-800' :
                            opp.probability >= 50 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>
                            {opp.probability}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <PipelineChart />
          </div>
          <div>
            <RecentActivities />
          </div>
        </div>
      </div>

      <AddContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        onSubmit={handleAddContact}
      />
    </div>
  );
}