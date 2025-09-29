import { Phone, Mail, Calendar, FileText, ArrowRight } from 'lucide-react';
import { formatDate } from '../../lib/utils';

const activities = [
  {
    id: '1',
    type: 'call',
    contact: 'Sarah Johnson',
    company: 'Pension Fund ABC',
    subject: 'Q3 Performance Review',
    date: new Date('2024-01-15'),
  },
  {
    id: '2',
    type: 'email',
    contact: 'Michael Chen',
    company: 'Endowment XYZ',
    subject: 'Fund Documentation Request',
    date: new Date('2024-01-14'),
  },
  {
    id: '3',
    type: 'meeting',
    contact: 'Emily Rodriguez',
    company: 'Family Office 123',
    subject: 'Investment Committee Presentation',
    date: new Date('2024-01-13'),
  },
  {
    id: '4',
    type: 'note',
    contact: 'David Wilson',
    company: 'Insurance Co DEF',
    subject: 'Follow-up on allocation increase',
    date: new Date('2024-01-12'),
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
      return 'bg-success-50 text-success-600 border-success-200';
    case 'email':
      return 'bg-brand-50 text-brand-600 border-brand-200';
    case 'meeting':
      return 'bg-purple-50 text-purple-600 border-purple-200';
    default:
      return 'bg-slate-50 text-slate-600 border-slate-200';
  }
};

export default function RecentActivities() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <h3 className="section-header mb-0">Recent Activities</h3>
          <button className="btn-ghost flex items-center text-brand-600 hover:text-brand-700">
            View all
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
      
      <div className="card-body">
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = getActivityIcon(activity.type);
            const colorClass = getActivityColor(activity.type);
            
            return (
              <div key={activity.id} className={`flex items-start space-x-4 p-4 rounded-lg hover:bg-slate-25 transition-colors duration-200 ${index !== activities.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className={`w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 mb-1">
                    {activity.subject}
                  </p>
                  <p className="text-sm text-slate-600 mb-2">
                    {activity.contact} • {activity.company}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(activity.date)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}