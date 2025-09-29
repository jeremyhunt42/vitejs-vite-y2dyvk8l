import { useState } from 'react';
import { Plus, Phone, Mail, Calendar, FileText, ListFilter as Filter } from 'lucide-react';
import { formatDate } from '../lib/utils';

const mockActivities = [
  {
    id: '1',
    type: 'call',
    contactName: 'Sarah Johnson',
    company: 'Pension Fund ABC',
    subject: 'Q4 Performance Review Discussion',
    description: 'Discussed fund performance and upcoming investment opportunities.',
    date: new Date('2024-01-15'),
    outcome: 'Positive - interested in increasing allocation',
    followUpDate: new Date('2024-01-22'),
  },
  {
    id: '2',
    type: 'email',
    contactName: 'Michael Chen',
    company: 'University Endowment',
    subject: 'Fund Documentation Request',
    description: 'Sent updated fund documents and performance reports.',
    date: new Date('2024-01-14'),
    outcome: 'Documents delivered',
    followUpDate: new Date('2024-01-21'),
  },
  {
    id: '3',
    type: 'meeting',
    contactName: 'Emily Rodriguez',
    company: 'Family Office',
    subject: 'Investment Committee Presentation',
    description: 'Presented Growth Equity Fund III to investment committee.',
    date: new Date('2024-01-13'),
    outcome: 'Committee approved for due diligence phase',
    followUpDate: new Date('2024-01-20'),
  },
  {
    id: '4',
    type: 'note',
    contactName: 'David Wilson',
    company: 'Insurance Co',
    subject: 'Market outlook discussion',
    description: 'Discussed current market conditions and investment strategy.',
    date: new Date('2024-01-12'),
    outcome: 'Scheduled follow-up meeting',
    followUpDate: new Date('2024-01-19'),
  },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'call':
      return Phone;
    case 'email':
      return Mail;
    case 'meeting':
      return Calendar;
    default:
      return FileText;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case 'call':
      return 'bg-green-100 text-green-600 border-green-200';
    case 'email':
      return 'bg-blue-100 text-blue-600 border-blue-200';
    case 'meeting':
      return 'bg-purple-100 text-purple-600 border-purple-200';
    default:
      return 'bg-gray-100 text-gray-600 border-gray-200';
  }
};

export default function Activities() {
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredActivities = mockActivities.filter(activity => {
    const matchesType = selectedType === 'all' || activity.type === selectedType;
    const matchesSearch = 
      activity.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesType && matchesSearch;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Activities</h1>
        <button className="btn-primary flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Log Activity
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search activities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field"
          />
        </div>
        <div className="flex items-center space-x-3">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Types</option>
            <option value="call">Calls</option>
            <option value="email">Emails</option>
            <option value="meeting">Meetings</option>
            <option value="note">Notes</option>
          </select>
        </div>
      </div>

      {/* Activities List */}
      <div className="space-y-4">
        {filteredActivities.map((activity) => {
          const Icon = getActivityIcon(activity.type);
          const colorClass = getActivityColor(activity.type);

          return (
            <div key={activity.id} className="card hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {activity.subject}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {activity.contactName} • {activity.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{formatDate(activity.date)}</p>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${colorClass}`}>
                        {activity.type}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{activity.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-gray-200">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Outcome:</p>
                      <p className="text-sm text-gray-900">{activity.outcome}</p>
                    </div>
                    {activity.followUpDate && (
                      <div>
                        <p className="text-sm font-medium text-gray-600">Follow-up:</p>
                        <p className="text-sm text-gray-900">{formatDate(activity.followUpDate)}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No activities found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}