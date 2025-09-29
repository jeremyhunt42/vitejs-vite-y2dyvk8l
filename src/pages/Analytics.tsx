import { useState } from 'react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ScatterChart, Scatter } from 'recharts';
import { TrendingUp, TrendingDown, Users, DollarSign, Target, Award, Building2, Percent, Activity } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

// Enhanced mock data for analytics
const aumGrowthData = [
  { month: 'Jan 2023', aum: 1800000000, netFlows: 150000000, performance: 45000000 },
  { month: 'Feb 2023', aum: 1850000000, netFlows: 25000000, performance: 25000000 },
  { month: 'Mar 2023', aum: 1920000000, netFlows: 40000000, performance: 30000000 },
  { month: 'Apr 2023', aum: 1980000000, netFlows: 35000000, performance: 25000000 },
  { month: 'May 2023', aum: 2050000000, netFlows: 45000000, performance: 25000000 },
  { month: 'Jun 2023', aum: 2150000000, netFlows: 75000000, performance: 25000000 },
  { month: 'Jul 2023', aum: 2250000000, netFlows: 75000000, performance: 25000000 },
  { month: 'Aug 2023', aum: 2350000000, netFlows: 75000000, performance: 25000000 },
  { month: 'Sep 2023', aum: 2450000000, netFlows: 75000000, performance: 25000000 },
  { month: 'Oct 2023', aum: 2580000000, netFlows: 100000000, performance: 30000000 },
  { month: 'Nov 2023', aum: 2720000000, netFlows: 110000000, performance: 30000000 },
  { month: 'Dec 2023', aum: 2850000000, netFlows: 100000000, performance: 30000000 },
  { month: 'Jan 2024', aum: 3000000000, netFlows: 120000000, performance: 30000000 },
];

const pipelineConversionData = [
  { stage: 'Prospecting', count: 45, value: 2250000000, conversionRate: 15 },
  { stage: 'Initial Meeting', count: 32, value: 1600000000, conversionRate: 25 },
  { stage: 'Open Dialogue', count: 28, value: 1400000000, conversionRate: 35 },
  { stage: 'Office Visit', count: 18, value: 900000000, conversionRate: 55 },
  { stage: 'Due Diligence', count: 12, value: 600000000, conversionRate: 70 },
  { stage: 'Finish Line', count: 8, value: 400000000, conversionRate: 85 },
  { stage: 'Committed', count: 6, value: 300000000, conversionRate: 100 },
];

const performanceByStrategy = [
  { strategy: 'Opportunistic Credit', netIRR: 13.2, grossIRR: 15.8, aum: 1200000000, vintage: 2022 },
  { strategy: 'Long/Short Credit', netIRR: 11.8, grossIRR: 14.2, aum: 950000000, vintage: 2021 },
  { strategy: 'Direct Lending', netIRR: 10.5, grossIRR: 12.8, aum: 1800000000, vintage: 2020 },
  { strategy: 'Distressed Credit', netIRR: 15.8, grossIRR: 18.9, aum: 650000000, vintage: 2023 },
  { strategy: 'High Yield', netIRR: 9.2, grossIRR: 11.1, aum: 750000000, vintage: 2021 },
  { strategy: 'Multi-Strategy', netIRR: 12.1, grossIRR: 14.7, aum: 1100000000, vintage: 2020 },
];

const investorTypeAnalysis = [
  { type: 'Pension Funds', count: 28, aum: 1200000000, avgCommitment: 42857143, color: '#3b82f6' },
  { type: 'Endowments', count: 22, aum: 950000000, avgCommitment: 43181818, color: '#10b981' },
  { type: 'Family Offices', count: 18, aum: 800000000, avgCommitment: 44444444, color: '#f59e0b' },
  { type: 'Insurance', count: 12, aum: 600000000, avgCommitment: 50000000, color: '#ef4444' },
  { type: 'OCIO', count: 15, aum: 750000000, avgCommitment: 50000000, color: '#8b5cf6' },
  { type: 'Consultants', count: 8, aum: 200000000, avgCommitment: 25000000, color: '#06b6d4' },
];

const geographicDistribution = [
  { region: 'North America', count: 65, aum: 2800000000, percentage: 68.3, color: '#3b82f6' },
  { region: 'Europe', count: 18, aum: 750000000, percentage: 18.3, color: '#10b981' },
  { region: 'Asia Pacific', count: 12, aum: 450000000, percentage: 11.0, color: '#f59e0b' },
  { region: 'Other', count: 8, aum: 100000000, percentage: 2.4, color: '#ef4444' },
];

const repPerformanceData = [
  { rep: 'Jeremy', totalPipeline: 2850000000, weightedPipeline: 1425000000, opportunities: 28, closedDeals: 8, winRate: 28.6, avgDealSize: 101785714 },
  { rep: 'Sarah', totalPipeline: 2100000000, weightedPipeline: 945000000, opportunities: 22, closedDeals: 6, winRate: 27.3, avgDealSize: 95454545 },
  { rep: 'Michael', totalPipeline: 1950000000, weightedPipeline: 877500000, opportunities: 25, closedDeals: 7, winRate: 28.0, avgDealSize: 78000000 },
  { rep: 'Lisa', totalPipeline: 1750000000, weightedPipeline: 787500000, opportunities: 20, closedDeals: 5, winRate: 25.0, avgDealSize: 87500000 },
];

const monthlyActivityData = [
  { month: 'Jan', calls: 145, emails: 320, meetings: 85, proposals: 12 },
  { month: 'Feb', calls: 132, emails: 298, meetings: 78, proposals: 15 },
  { month: 'Mar', calls: 158, emails: 345, meetings: 92, proposals: 18 },
  { month: 'Apr', calls: 167, emails: 378, meetings: 98, proposals: 14 },
  { month: 'May', calls: 142, emails: 312, meetings: 88, proposals: 16 },
  { month: 'Jun', calls: 175, emails: 395, meetings: 105, proposals: 22 },
  { month: 'Jul', calls: 189, emails: 425, meetings: 112, proposals: 19 },
  { month: 'Aug', calls: 156, emails: 348, meetings: 95, proposals: 17 },
];

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('12m');

  const tabs = [
    { id: 'overview', name: 'Overview', icon: TrendingUp },
    { id: 'performance', name: 'Performance', icon: Award },
    { id: 'pipeline', name: 'Pipeline', icon: Target },
    { id: 'investors', name: 'Investors', icon: Users },
    { id: 'team', name: 'Team', icon: Building2 },
    { id: 'revenue', name: 'Revenue', icon: DollarSign },
  ];

  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total AUM</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(3000000000)}
              </p>
              <p className="text-sm text-green-600 mt-1">+12.5% YoY</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Active Investors</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">103</p>
              <p className="text-sm text-green-600 mt-1">+8 this quarter</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Pipeline Value</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(8650000000)}
              </p>
              <p className="text-sm text-orange-600 mt-1">95 opportunities</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Avg Net IRR</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">12.8%</p>
              <p className="text-sm text-green-600 mt-1">vs 10.2% benchmark</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* AUM Growth Chart */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">AUM Growth & Composition</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={aumGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${(value / 1000000000).toFixed(1)}B`}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  formatCurrency(value), 
                  name === 'aum' ? 'Total AUM' : name === 'netFlows' ? 'Net Flows' : 'Performance'
                ]}
                labelStyle={{ color: '#374151' }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="aum" 
                stackId="1"
                stroke="#3b82f6" 
                fill="#3b82f6" 
                fillOpacity={0.6}
                name="Total AUM"
              />
              <Area 
                type="monotone" 
                dataKey="netFlows" 
                stackId="2"
                stroke="#10b981" 
                fill="#10b981" 
                fillOpacity={0.6}
                name="Net Flows"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Geographic & Investor Type Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Geographic Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={geographicDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="aum"
                  label={({ region, percentage }) => `${region}: ${percentage}%`}
                >
                  {geographicDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
                          <p className="font-semibold">{data.region}</p>
                          <p>Count: {data.count} investors</p>
                          <p>AUM: {formatCurrency(data.aum)}</p>
                          <p>Percentage: {data.percentage}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Investor Type Analysis</h3>
          <div className="space-y-4">
            {investorTypeAnalysis.map((type, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: type.color }}
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{type.type}</p>
                    <p className="text-xs text-slate-500">{type.count} investors</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-900">
                    {formatCurrency(type.aum)}
                  </p>
                  <p className="text-xs text-slate-500">
                    Avg: {formatCurrency(type.avgCommitment)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPerformanceTab = () => (
    <div className="space-y-8">
      {/* Performance by Strategy */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Performance by Strategy</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart data={performanceByStrategy}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="aum" 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${(value / 1000000000).toFixed(1)}B`}
                name="AUM"
                label={{ value: 'AUM ($B)', position: 'insideBottom', offset: -10 }}
              />
              <YAxis 
                dataKey="netIRR"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
                name="Net IRR"
                label={{ value: 'Net IRR (%)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
                        <p className="font-semibold">{data.strategy}</p>
                        <p>AUM: {formatCurrency(data.aum)}</p>
                        <p>Net IRR: {data.netIRR}%</p>
                        <p>Gross IRR: {data.grossIRR}%</p>
                        <p>Vintage: {data.vintage}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Scatter 
                dataKey="netIRR" 
                fill="#3b82f6" 
                r={8}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Strategy Performance Table */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Strategy Performance Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Strategy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  AUM
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Net IRR
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Gross IRR
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Vintage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {performanceByStrategy.map((strategy, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">
                    {strategy.strategy}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {formatCurrency(strategy.aum)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${
                      strategy.netIRR >= 12 ? 'text-green-600' : 
                      strategy.netIRR >= 10 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {strategy.netIRR}%
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${
                      strategy.grossIRR >= 15 ? 'text-green-600' : 
                      strategy.grossIRR >= 12 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {strategy.grossIRR}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {strategy.vintage}
                  </td>
                  <td className="px-6 py-4">
                    {strategy.netIRR >= 12 ? (
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPipelineTab = () => (
    <div className="space-y-8">
      {/* Pipeline Conversion Funnel */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Pipeline Conversion Funnel</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pipelineConversionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="stage"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${(value / 1000000000).toFixed(1)}B`}
              />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
                        <p className="font-semibold">{label}</p>
                        <p>Opportunities: {data.count}</p>
                        <p>Value: {formatCurrency(data.value)}</p>
                        <p>Conversion Rate: {data.conversionRate}%</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar 
                dataKey="value" 
                fill="#3b82f6" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pipeline Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Pipeline</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(8650000000)}
              </p>
              <p className="text-sm text-slate-500 mt-1">95 opportunities</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Weighted Pipeline</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(4035000000)}
              </p>
              <p className="text-sm text-green-600 mt-1">46.7% probability</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Percent className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Conversion Rate</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">27.2%</p>
              <p className="text-sm text-orange-600 mt-1">Above industry avg</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInvestorsTab = () => (
    <div className="space-y-8">
      {/* Investor Type Distribution */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Investor Type Distribution</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={investorTypeAnalysis}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="type" tick={{ fontSize: 12 }} />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${(value / 1000000000).toFixed(1)}B`}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  name === 'aum' ? formatCurrency(value) : value,
                  name === 'aum' ? 'AUM' : 'Count'
                ]}
              />
              <Bar dataKey="aum" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Investor Metrics Table */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Investor Analysis</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Investor Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Count
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Total AUM
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Avg Commitment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  % of Portfolio
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {investorTypeAnalysis.map((type, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-3"
                        style={{ backgroundColor: type.color }}
                      />
                      <span className="text-sm font-medium text-slate-900">{type.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">{type.count}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">
                    {formatCurrency(type.aum)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {formatCurrency(type.avgCommitment)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {((type.aum / 4500000000) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderTeamTab = () => (
    <div className="space-y-8">
      {/* Team Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {repPerformanceData.map((rep, index) => (
          <div key={index} className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-slate-900">{rep.rep}</h4>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate-600">Pipeline</p>
                <p className="text-lg font-bold text-slate-900">
                  {formatCurrency(rep.totalPipeline)}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Win Rate</p>
                <p className="text-lg font-bold text-slate-900">{rep.winRate}%</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Avg Deal Size</p>
                <p className="text-lg font-bold text-slate-900">
                  {formatCurrency(rep.avgDealSize)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Tracking */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Team Activity Tracking</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} name="Calls" />
              <Line type="monotone" dataKey="emails" stroke="#10b981" strokeWidth={2} name="Emails" />
              <Line type="monotone" dataKey="meetings" stroke="#f59e0b" strokeWidth={2} name="Meetings" />
              <Line type="monotone" dataKey="proposals" stroke="#ef4444" strokeWidth={2} name="Proposals" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Team Performance Table */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Team Performance Metrics</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Representative
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Total Pipeline
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Weighted Pipeline
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Opportunities
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Closed Deals
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Win Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Avg Deal Size
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {repPerformanceData.map((rep, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{rep.rep}</td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {formatCurrency(rep.totalPipeline)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {formatCurrency(rep.weightedPipeline)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">{rep.opportunities}</td>
                  <td className="px-6 py-4 text-sm text-slate-900">{rep.closedDeals}</td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${
                      rep.winRate >= 28 ? 'text-green-600' : 
                      rep.winRate >= 25 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {rep.winRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {formatCurrency(rep.avgDealSize)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderRevenueTab = () => (
    <div className="space-y-8">
      {/* Revenue Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Management Fees</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(55000000)}
              </p>
              <p className="text-sm text-green-600 mt-1">+15.2% YoY</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Performance Fees</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(44000000)}
              </p>
              <p className="text-sm text-green-600 mt-1">+28.5% YoY</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Transaction Fees</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(11900000)}
              </p>
              <p className="text-sm text-green-600 mt-1">+22.8% YoY</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quarterly Revenue Breakdown */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Quarterly Revenue Breakdown</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { quarter: 'Q1', managementFees: 12500000, performanceFees: 8500000, transactionFees: 2100000 },
              { quarter: 'Q2', managementFees: 13200000, performanceFees: 9200000, transactionFees: 2800000 },
              { quarter: 'Q3', managementFees: 14100000, performanceFees: 11800000, transactionFees: 3200000 },
              { quarter: 'Q4', managementFees: 15200000, performanceFees: 14500000, transactionFees: 3800000 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
              />
              <Tooltip 
                formatter={(value: number) => [formatCurrency(value), '']}
              />
              <Legend />
              <Bar dataKey="managementFees" stackId="a" fill="#3b82f6" name="Management Fees" />
              <Bar dataKey="performanceFees" stackId="a" fill="#10b981" name="Performance Fees" />
              <Bar dataKey="transactionFees" stackId="a" fill="#f59e0b" name="Transaction Fees" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue Projections */}
      <div className="bg-white rounded-lg shadow-card border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Revenue Projections</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-md font-medium text-slate-900 mb-4">2024 Projections</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Management Fees</span>
                <span className="font-medium">{formatCurrency(62000000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Performance Fees</span>
                <span className="font-medium">{formatCurrency(52000000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Transaction Fees</span>
                <span className="font-medium">{formatCurrency(14000000)}</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="font-semibold text-slate-900">Total Projected</span>
                <span className="font-semibold text-slate-900">{formatCurrency(128000000)}</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-md font-medium text-slate-900 mb-4">Growth Targets</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Revenue Growth</span>
                <span className="font-medium text-green-600">+18.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">AUM Growth</span>
                <span className="font-medium text-green-600">+25.0%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">New Investors</span>
                <span className="font-medium text-green-600">+15</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="font-semibold text-slate-900">Target AUM</span>
                <span className="font-semibold text-slate-900">{formatCurrency(3750000000)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-full bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Analytics Dashboard</h1>
            <p className="text-slate-600 mt-1">Comprehensive insights across all business metrics</p>
          </div>
          <div className="flex space-x-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="input-field w-auto"
            >
              <option value="3m">Last 3 Months</option>
              <option value="6m">Last 6 Months</option>
              <option value="12m">Last 12 Months</option>
              <option value="24m">Last 24 Months</option>
            </select>
            <button className="btn-secondary">Export Report</button>
            <button className="btn-primary">Schedule Report</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 border-b border-slate-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === tab.id
                      ? 'border-brand-500 text-brand-600'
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
        {activeTab === 'performance' && renderPerformanceTab()}
        {activeTab === 'pipeline' && renderPipelineTab()}
        {activeTab === 'investors' && renderInvestorsTab()}
        {activeTab === 'team' && renderTeamTab()}
        {activeTab === 'revenue' && renderRevenueTab()}
      </div>
    </div>
  );
}