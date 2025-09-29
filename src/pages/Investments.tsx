import { TrendingUp, DollarSign, Users, Target, Award, Eye, FileText, Download } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../lib/utils';

// Import the fund data from FundDetail
const fundData = {
  '1': {
    name: 'Credit Opportunities Fund IV',
    strategy: 'Opportunistic Credit',
    status: 'fundraising',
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
        managementFee: 1.75,
        carriedInterest: 20,
        anchorInvestor: true,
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
        investmentDate: new Date('2024-03-01'),
        lastDistribution: new Date('2024-03-15'),
        status: 'active'
      }
    ]
  },
  '2': {
    name: 'Long/Short Credit Fund III',
    strategy: 'Long/Short Credit',
    status: 'investing',
    investors: [
      {
        id: '6',
        name: 'Bridgewater Associates',
        commitment: 200000000,
        called: 180000000,
        distributed: 65000000,
        nav: 125000000,
        netIRR: 14.8,
        netMultiple: 1.56,
        managementFee: 1.5,
        carriedInterest: 18,
        anchorInvestor: true,
        investmentDate: new Date('2023-03-15'),
        lastDistribution: new Date('2024-01-15'),
        status: 'active'
      },
      {
        id: '7',
        name: 'Two Sigma Investments',
        commitment: 150000000,
        called: 135000000,
        distributed: 48000000,
        nav: 95000000,
        netIRR: 13.9,
        netMultiple: 1.52,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        investmentDate: new Date('2023-04-01'),
        lastDistribution: new Date('2024-01-15'),
        status: 'active'
      },
      {
        id: '8',
        name: 'General Atlantic',
        commitment: 125000000,
        called: 112500000,
        distributed: 38000000,
        nav: 82000000,
        netIRR: 13.2,
        netMultiple: 1.47,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        investmentDate: new Date('2023-05-15'),
        lastDistribution: new Date('2024-01-15'),
        status: 'active'
      }
    ]
  },
  '3': {
    name: 'Private Credit SMA Platform',
    strategy: 'Direct Lending',
    status: 'investing',
    investors: [
      {
        id: '9',
        name: 'Apollo Investment Partners',
        commitment: 500000000,
        called: 350000000,
        distributed: 85000000,
        nav: 285000000,
        netIRR: 11.8,
        netMultiple: 1.34,
        managementFee: 1.25,
        carriedInterest: 15,
        anchorInvestor: true,
        investmentDate: new Date('2022-06-01'),
        lastDistribution: new Date('2024-02-15'),
        status: 'active'
      },
      {
        id: '10',
        name: 'Vista Equity Partners',
        commitment: 400000000,
        called: 280000000,
        distributed: 68000000,
        nav: 228000000,
        netIRR: 11.2,
        netMultiple: 1.31,
        managementFee: 1.5,
        carriedInterest: 15,
        anchorInvestor: false,
        investmentDate: new Date('2022-08-15'),
        lastDistribution: new Date('2024-02-15'),
        status: 'active'
      }
    ]
  },
  '4': {
    name: 'Distressed Credit Fund II',
    strategy: 'Distressed Credit',
    status: 'investing',
    investors: [
      {
        id: '11',
        name: 'Cerberus Capital',
        commitment: 325000000,
        called: 195000000,
        distributed: 42000000,
        nav: 168000000,
        netIRR: 15.8,
        netMultiple: 1.38,
        managementFee: 1.75,
        carriedInterest: 18,
        anchorInvestor: true,
        investmentDate: new Date('2023-01-15'),
        lastDistribution: new Date('2024-01-30'),
        status: 'active'
      },
      {
        id: '12',
        name: 'Advent International',
        commitment: 200000000,
        called: 120000000,
        distributed: 28000000,
        nav: 102000000,
        netIRR: 14.9,
        netMultiple: 1.35,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        investmentDate: new Date('2023-03-01'),
        lastDistribution: new Date('2024-01-30'),
        status: 'active'
      }
    ]
  },
  '5': {
    name: 'High Yield Credit Fund II',
    strategy: 'High Yield',
    status: 'investing',
    investors: [
      {
        id: '13',
        name: 'Lone Star Funds',
        commitment: 275000000,
        called: 220000000,
        distributed: 78000000,
        nav: 155000000,
        netIRR: 12.8,
        netMultiple: 1.41,
        managementFee: 1.5,
        carriedInterest: 18,
        anchorInvestor: true,
        investmentDate: new Date('2023-02-01'),
        lastDistribution: new Date('2024-02-01'),
        status: 'active'
      },
      {
        id: '14',
        name: 'Insight Partners',
        commitment: 175000000,
        called: 140000000,
        distributed: 48000000,
        nav: 102000000,
        netIRR: 12.1,
        netMultiple: 1.38,
        managementFee: 1.75,
        carriedInterest: 20,
        anchorInvestor: false,
        investmentDate: new Date('2023-04-15'),
        lastDistribution: new Date('2024-02-01'),
        status: 'active'
      }
    ]
  },
  '6': {
    name: 'Multi-Strategy Credit Fund I',
    strategy: 'Multi-Strategy',
    status: 'harvesting',
    investors: [
      {
        id: '15',
        name: 'Centerbridge Partners',
        commitment: 400000000,
        called: 400000000,
        distributed: 185000000,
        nav: 245000000,
        netIRR: 16.2,
        netMultiple: 1.73,
        managementFee: 1.5,
        carriedInterest: 15,
        anchorInvestor: true,
        investmentDate: new Date('2022-04-01'),
        lastDistribution: new Date('2024-03-01'),
        status: 'active'
      },
      {
        id: '16',
        name: 'Renaissance Technologies',
        commitment: 200000000,
        called: 200000000,
        distributed: 92000000,
        nav: 122000000,
        netIRR: 15.8,
        netMultiple: 1.69,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        investmentDate: new Date('2022-06-15'),
        lastDistribution: new Date('2024-03-01'),
        status: 'active'
      },
      {
        id: '17',
        name: 'Thoma Bravo',
        commitment: 250000000,
        called: 250000000,
        distributed: 115000000,
        nav: 152000000,
        netIRR: 15.5,
        netMultiple: 1.67,
        managementFee: 2.0,
        carriedInterest: 20,
        anchorInvestor: false,
        investmentDate: new Date('2022-08-01'),
        lastDistribution: new Date('2024-03-01'),
        status: 'active'
      }
    ]
  }
};

// Flatten all investments from all funds
const allInvestments = Object.entries(fundData).flatMap(([fundId, fund]) =>
  fund.investors.map(investor => ({
    ...investor,
    fundId,
    fundName: fund.name,
    fundStrategy: fund.strategy,
    fundStatus: fund.status
  }))
);

// Detailed hedge fund transaction data for individual investments
const hedgeFundTransactions = {
  '1': { // Blackstone Capital - Credit Opportunities Fund IV
    investorName: 'Blackstone Capital',
    fundName: 'Credit Opportunities Fund IV',
    fundStrategy: 'Opportunistic Credit',
    accountNumber: 'BC-COF4-001',
    managementFee: 1.75,
    performanceFee: 20,
    highWaterMark: 1.42,
    redemptionNotice: '90 days',
    lockupPeriod: '2 years',
    transactions: [
      { date: new Date('2024-01-15'), type: 'subscription', amount: 25000000, nav: 1.000, shares: 25000000, balance: 25000000, notes: 'Initial subscription' },
      { date: new Date('2024-02-01'), type: 'performance', amount: 0, nav: 1.032, shares: 25000000, balance: 25800000, notes: 'Monthly NAV update' },
      { date: new Date('2024-02-15'), type: 'subscription', amount: 15000000, nav: 1.032, shares: 14534884, balance: 40800000, notes: 'Additional subscription' },
      { date: new Date('2024-03-01'), type: 'performance', amount: 0, nav: 1.045, shares: 39534884, balance: 41314014, notes: 'Monthly NAV update' },
      { date: new Date('2024-03-15'), type: 'distribution', amount: -2000000, nav: 1.045, shares: 39534884, balance: 39314014, notes: 'Quarterly distribution' },
      { date: new Date('2024-04-01'), type: 'performance', amount: 0, nav: 1.058, shares: 39534884, balance: 41828431, notes: 'Monthly NAV update' },
      { date: new Date('2024-04-15'), type: 'subscription', amount: 20000000, nav: 1.058, shares: 18903591, balance: 61828431, notes: 'Q2 subscription' },
      { date: new Date('2024-05-01'), type: 'performance', amount: 0, nav: 1.071, shares: 58438475, balance: 62587675, notes: 'Monthly NAV update' },
      { date: new Date('2024-05-15'), type: 'subscription', amount: 10000000, nav: 1.071, shares: 9336918, balance: 72587675, notes: 'Additional subscription' },
      { date: new Date('2024-06-01'), type: 'performance', amount: 0, nav: 1.084, shares: 67775393, balance: 73468726, notes: 'Monthly NAV update' },
      { date: new Date('2024-06-15'), type: 'distribution', amount: -3500000, nav: 1.084, shares: 67775393, balance: 69968726, notes: 'Semi-annual distribution' },
      { date: new Date('2024-07-01'), type: 'performance', amount: 0, nav: 1.097, shares: 67775393, balance: 74348556, notes: 'Monthly NAV update' },
      { date: new Date('2024-07-15'), type: 'subscription', amount: 25000000, nav: 1.097, shares: 22790429, balance: 99348556, notes: 'Mid-year subscription' },
      { date: new Date('2024-08-01'), type: 'performance', amount: 0, nav: 1.110, shares: 90565822, balance: 100528262, notes: 'Monthly NAV update' },
      { date: new Date('2024-08-15'), type: 'redemption', amount: -15000000, nav: 1.110, shares: -13513514, balance: 85528262, notes: 'Partial redemption' },
      { date: new Date('2024-09-01'), type: 'performance', amount: 0, nav: 1.123, shares: 77052308, balance: 86507722, notes: 'Monthly NAV update' },
      { date: new Date('2024-09-15'), type: 'distribution', amount: -4200000, nav: 1.123, shares: 77052308, balance: 82307722, notes: 'Quarterly distribution' },
      { date: new Date('2024-10-01'), type: 'performance', amount: 0, nav: 1.136, shares: 77052308, balance: 87507422, notes: 'Monthly NAV update' },
      { date: new Date('2024-10-15'), type: 'subscription', amount: 12000000, nav: 1.136, shares: 10563380, balance: 99507422, notes: 'Q4 subscription' },
      { date: new Date('2024-11-01'), type: 'performance', amount: 0, nav: 1.149, shares: 87615688, balance: 100710395, notes: 'Monthly NAV update' },
      { date: new Date('2024-11-15'), type: 'redemption', amount: -8000000, nav: 1.149, shares: -6962576, balance: 92710395, notes: 'Year-end redemption' },
      { date: new Date('2024-12-01'), type: 'performance', amount: 0, nav: 1.162, shares: 80653112, balance: 93718808, notes: 'Monthly NAV update' },
      { date: new Date('2024-12-15'), type: 'distribution', amount: -5800000, nav: 1.162, shares: 80653112, balance: 87918808, notes: 'Year-end distribution' }
    ]
  },
  '2': { // Apollo Investment Partners - Private Credit SMA Platform
    investorName: 'Apollo Investment Partners',
    fundName: 'Private Credit SMA Platform',
    fundStrategy: 'Direct Lending',
    accountNumber: 'AP-PCSMA-002',
    managementFee: 1.25,
    performanceFee: 15,
    highWaterMark: 1.38,
    redemptionNotice: '60 days',
    lockupPeriod: '1 year',
    transactions: [
      { date: new Date('2022-06-01'), type: 'subscription', amount: 50000000, nav: 1.000, shares: 50000000, balance: 50000000, notes: 'Initial subscription' },
      { date: new Date('2022-07-01'), type: 'performance', amount: 0, nav: 1.018, shares: 50000000, balance: 50900000, notes: 'Monthly NAV update' },
      { date: new Date('2022-08-01'), type: 'subscription', amount: 25000000, nav: 1.018, shares: 24557523, balance: 75900000, notes: 'Additional subscription' },
      { date: new Date('2022-09-01'), type: 'performance', amount: 0, nav: 1.035, shares: 74557523, balance: 77166896, notes: 'Monthly NAV update' },
      { date: new Date('2022-09-15'), type: 'distribution', amount: -1500000, nav: 1.035, shares: 74557523, balance: 75666896, notes: 'Quarterly distribution' },
      { date: new Date('2022-10-01'), type: 'performance', amount: 0, nav: 1.052, shares: 74557523, balance: 78434314, notes: 'Monthly NAV update' },
      { date: new Date('2022-11-01'), type: 'subscription', amount: 30000000, nav: 1.052, shares: 28517110, balance: 108434314, notes: 'Q4 subscription' },
      { date: new Date('2022-12-01'), type: 'performance', amount: 0, nav: 1.069, shares: 103074633, balance: 110186842, notes: 'Monthly NAV update' },
      { date: new Date('2022-12-15'), type: 'distribution', amount: -2800000, nav: 1.069, shares: 103074633, balance: 107386842, notes: 'Year-end distribution' },
      { date: new Date('2023-01-01'), type: 'performance', amount: 0, nav: 1.086, shares: 103074633, balance: 111939083, notes: 'Monthly NAV update' },
      { date: new Date('2023-02-01'), type: 'subscription', amount: 40000000, nav: 1.086, shares: 36845038, balance: 151939083, notes: 'Q1 subscription' },
      { date: new Date('2023-03-01'), type: 'performance', amount: 0, nav: 1.103, shares: 139919671, balance: 154311737, notes: 'Monthly NAV update' },
      { date: new Date('2023-03-15'), type: 'distribution', amount: -3200000, nav: 1.103, shares: 139919671, balance: 151111737, notes: 'Quarterly distribution' },
      { date: new Date('2023-04-01'), type: 'performance', amount: 0, nav: 1.120, shares: 139919671, balance: 156710032, notes: 'Monthly NAV update' },
      { date: new Date('2023-05-01'), type: 'redemption', amount: -20000000, nav: 1.120, shares: -17857143, balance: 136710032, notes: 'Partial redemption' },
      { date: new Date('2023-06-01'), type: 'performance', amount: 0, nav: 1.137, shares: 122062528, balance: 138785142, notes: 'Monthly NAV update' },
      { date: new Date('2023-06-15'), type: 'distribution', amount: -4100000, nav: 1.137, shares: 122062528, balance: 134685142, notes: 'Semi-annual distribution' },
      { date: new Date('2023-07-01'), type: 'performance', amount: 0, nav: 1.154, shares: 122062528, balance: 140876117, notes: 'Monthly NAV update' },
      { date: new Date('2023-08-01'), type: 'subscription', amount: 35000000, nav: 1.154, shares: 30329446, balance: 175876117, notes: 'Mid-year subscription' },
      { date: new Date('2023-09-01'), type: 'performance', amount: 0, nav: 1.171, shares: 152391974, balance: 178450838, notes: 'Monthly NAV update' },
      { date: new Date('2023-09-15'), type: 'distribution', amount: -5500000, nav: 1.171, shares: 152391974, balance: 172950838, notes: 'Quarterly distribution' },
      { date: new Date('2023-10-01'), type: 'performance', amount: 0, nav: 1.188, shares: 152391974, balance: 181041702, notes: 'Monthly NAV update' },
      { date: new Date('2023-11-01'), type: 'redemption', amount: -25000000, nav: 1.188, shares: -21043771, balance: 156041702, notes: 'Year-end redemption' },
      { date: new Date('2023-12-01'), type: 'performance', amount: 0, nav: 1.205, shares: 131348203, balance: 158374665, notes: 'Monthly NAV update' },
      { date: new Date('2023-12-15'), type: 'distribution', amount: -6200000, nav: 1.205, shares: 131348203, balance: 152174665, notes: 'Year-end distribution' },
      { date: new Date('2024-01-01'), type: 'performance', amount: 0, nav: 1.222, shares: 131348203, balance: 160507584, notes: 'Monthly NAV update' },
      { date: new Date('2024-01-15'), type: 'subscription', amount: 45000000, nav: 1.222, shares: 36825286, balance: 205507584, notes: 'New year subscription' },
      { date: new Date('2024-02-01'), type: 'performance', amount: 0, nav: 1.239, shares: 168173489, balance: 208366893, notes: 'Monthly NAV update' },
      { date: new Date('2024-03-01'), type: 'performance', amount: 0, nav: 1.256, shares: 168173489, balance: 211225902, notes: 'Monthly NAV update' },
      { date: new Date('2024-03-15'), type: 'distribution', amount: -7800000, nav: 1.256, shares: 168173489, balance: 203425902, notes: 'Quarterly distribution' }
    ]
  }
  // Add more detailed transaction histories for other investments as needed
};

export default function Investments() {
  const [selectedInvestment, setSelectedInvestment] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'summary' | 'detail'>('summary');

  const totalInvestments = allInvestments.reduce((sum, inv) => sum + inv.commitment, 0);
  const totalCalled = allInvestments.reduce((sum, inv) => sum + inv.called, 0);
  const totalDistributed = allInvestments.reduce((sum, inv) => sum + inv.distributed, 0);
  const totalNAV = allInvestments.reduce((sum, inv) => sum + inv.nav, 0);
  const averageIRR = allInvestments.reduce((sum, inv) => sum + inv.netIRR, 0) / allInvestments.length;
  const averageMultiple = allInvestments.reduce((sum, inv) => sum + inv.netMultiple, 0) / allInvestments.length;

  const getPerformanceColor = (value: number, threshold: number = 0) => {
    return value >= threshold ? 'text-green-600' : 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'exited':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'subscription':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'redemption':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'distribution':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'performance':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleViewInvestmentDetail = (investmentId: string) => {
    setSelectedInvestment(investmentId);
    setViewMode('detail');
  };

  const handleBackToSummary = () => {
    setSelectedInvestment(null);
    setViewMode('summary');
  };

  // Render detailed investment view
  if (viewMode === 'detail' && selectedInvestment && hedgeFundTransactions[selectedInvestment as keyof typeof hedgeFundTransactions]) {
    const investmentDetail = hedgeFundTransactions[selectedInvestment as keyof typeof hedgeFundTransactions];
    const transactions = investmentDetail.transactions;
    
    // Calculate summary metrics
    const totalSubscriptions = transactions
      .filter(t => t.type === 'subscription')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalRedemptions = Math.abs(transactions
      .filter(t => t.type === 'redemption')
      .reduce((sum, t) => sum + t.amount, 0));
    
    const totalDistributions = Math.abs(transactions
      .filter(t => t.type === 'distribution')
      .reduce((sum, t) => sum + t.amount, 0));
    
    const currentShares = transactions[transactions.length - 1]?.shares || 0;
    const currentNAV = transactions[transactions.length - 1]?.nav || 1;
    const currentValue = currentShares * currentNAV;
    
    const netInvested = totalSubscriptions - totalRedemptions;
    const totalReturn = currentValue + totalDistributions - totalSubscriptions;
    const returnPercentage = totalSubscriptions > 0 ? (totalReturn / totalSubscriptions) * 100 : 0;

    return (
      <div className="min-h-full bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleBackToSummary}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                ← Back to Investments
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{investmentDetail.investorName}</h1>
                <p className="text-slate-600 mt-1">{investmentDetail.fundName} • {investmentDetail.fundStrategy}</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="btn-secondary flex items-center">
                <Download className="w-4 h-4 mr-2" />
                Export Transactions
              </button>
              <button className="btn-primary flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                Generate Statement
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Account Summary */}
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Account Summary</h3>
              <div className="text-sm text-slate-600">
                Account: {investmentDetail.accountNumber}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-1">Total Subscriptions</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalSubscriptions)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-1">Total Redemptions</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(totalRedemptions)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-1">Current Value</p>
                <p className="text-2xl font-bold text-slate-900">{formatCurrency(currentValue)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-1">Total Return</p>
                <p className={`text-2xl font-bold ${getPerformanceColor(returnPercentage, 0)}`}>
                  {returnPercentage > 0 ? '+' : ''}{returnPercentage.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Fund Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Management Fee:</span>
                      <span>{investmentDetail.managementFee}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Performance Fee:</span>
                      <span>{investmentDetail.performanceFee}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">High Water Mark:</span>
                      <span>{investmentDetail.highWaterMark}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Terms</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Redemption Notice:</span>
                      <span>{investmentDetail.redemptionNotice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Lockup Period:</span>
                      <span>{investmentDetail.lockupPeriod}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Current Position</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Shares:</span>
                      <span>{currentShares.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Current NAV:</span>
                      <span>{currentNAV.toFixed(3)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Net Invested:</span>
                      <span>{formatCurrency(netInvested)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="bg-white rounded-lg shadow-card border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900">Transaction History</h3>
              <p className="text-sm text-slate-600 mt-1">{transactions.length} transactions</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      NAV
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Shares
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Balance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {transactions.slice().reverse().map((transaction, index) => (
                    <tr key={index} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900">
                        {formatDate(transaction.date)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getTransactionTypeColor(transaction.type)}`}>
                          {transaction.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        {transaction.amount !== 0 ? (
                          <span className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                            {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900">
                        {transaction.nav.toFixed(3)}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900">
                        {transaction.shares.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">
                        {formatCurrency(transaction.balance)}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {transaction.notes}
                      </td>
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

  return (
    <div className="min-h-full bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Investments</h1>
            <p className="text-slate-600 mt-1">Track investor commitments and performance across all funds</p>
          </div>
          <div className="flex space-x-3">
            <button className="btn-secondary flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </button>
            <button className="btn-primary flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Commitments</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {formatCurrency(totalInvestments)}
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
                <p className="text-sm font-medium text-slate-600">Called Capital</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {formatCurrency(totalCalled)}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {((totalCalled / totalInvestments) * 100).toFixed(1)}% of commitments
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Distributions</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {formatCurrency(totalDistributed)}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {((totalDistributed / totalCalled) * 100).toFixed(1)}% of called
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
                <p className="text-sm font-medium text-slate-600">Current NAV</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {formatCurrency(totalNAV)}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Avg Multiple: {averageMultiple.toFixed(2)}x
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Portfolio Performance</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Average Net IRR</span>
                <span className={`text-xl font-bold ${getPerformanceColor(averageIRR, 10)}`}>
                  {averageIRR.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Average Net Multiple</span>
                <span className={`text-xl font-bold ${getPerformanceColor(averageMultiple, 1.2)}`}>
                  {averageMultiple.toFixed(2)}x
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Total Value (NAV + Distributions)</span>
                <span className="text-xl font-bold text-slate-900">
                  {formatCurrency(totalNAV + totalDistributed)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Unrealized Gain/Loss</span>
                <span className={`text-xl font-bold ${getPerformanceColor(totalNAV - (totalCalled - totalDistributed))}`}>
                  {formatCurrency(totalNAV - (totalCalled - totalDistributed))}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Fund Distribution</h3>
            <div className="space-y-4">
              {Object.entries(fundData).map(([fundId, fund]) => {
                const fundInvestments = fund.investors.length;
                const fundCommitments = fund.investors.reduce((sum, inv) => sum + inv.commitment, 0);
                return (
                  <div key={fundId} className="flex items-center justify-between">
                    <div className="flex-1">
                      <Link 
                        to={`/funds/${fundId}`}
                        className="text-sm font-medium text-slate-900 hover:text-blue-600 transition-colors"
                      >
                        {fund.name}
                      </Link>
                      <p className="text-xs text-slate-500">{fundInvestments} investors</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-900">
                        {formatCurrency(fundCommitments)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {((fundCommitments / totalInvestments) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Investments Table */}
        <div className="bg-white rounded-lg shadow-card border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">All Investments</h3>
            <p className="text-sm text-slate-600 mt-1">Detailed view of all investor commitments and performance</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Investor / Fund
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
                    Performance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Fee Structure
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {allInvestments.map((investment) => (
                  <tr key={`${investment.fundId}-${investment.id}`} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="flex items-center">
                          <div className="text-sm font-medium text-slate-900">
                            {investment.name}
                          </div>
                          {investment.anchorInvestor && (
                            <span className="ml-2 inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gold-100 text-gold-800 border border-gold-200">
                              <Award className="w-3 h-3 mr-1" />
                              Anchor
                            </span>
                          )}
                        </div>
                        <Link 
                          to={`/funds/${investment.fundId}`}
                          className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
                        >
                          {investment.fundName}
                        </Link>
                        <div className="text-xs text-slate-400">
                          {investment.fundStrategy} • Invested: {formatDate(investment.investmentDate)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">
                      {formatCurrency(investment.commitment)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="font-medium text-slate-900">
                          {formatCurrency(investment.called)}
                        </div>
                        <div className="text-slate-500">
                          NAV: {formatCurrency(investment.nav)}
                        </div>
                        <div className="text-xs text-slate-400">
                          {((investment.called / investment.commitment) * 100).toFixed(1)}% called
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="font-medium text-slate-900">
                          {formatCurrency(investment.distributed)}
                        </div>
                        <div className="text-xs text-slate-500">
                          Last: {formatDate(investment.lastDistribution)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className={`font-medium ${getPerformanceColor(investment.netIRR, 10)}`}>
                          IRR: {investment.netIRR}%
                        </div>
                        <div className={`font-medium ${getPerformanceColor(investment.netMultiple, 1.2)}`}>
                          Multiple: {investment.netMultiple}x
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="text-slate-900">
                          Mgmt: {investment.managementFee}%
                        </div>
                        <div className="text-slate-900">
                          Carry: {investment.carriedInterest}%
                        </div>
                        {investment.anchorInvestor && (
                          <div className="text-xs text-blue-600 mt-1">
                            Preferential terms
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(investment.status)}`}>
                        {investment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <Link 
                          to={`/funds/${investment.fundId}`}
                          className="p-1 text-slate-400 hover:text-blue-600 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button 
                          onClick={() => handleViewInvestmentDetail(investment.id)}
                          className="p-1 text-slate-400 hover:text-green-600 transition-colors"
                          title="View Transactions"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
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