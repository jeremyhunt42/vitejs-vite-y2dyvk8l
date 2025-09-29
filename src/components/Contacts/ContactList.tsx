import { useState } from 'react';
import { Search, ListFilter as Filter, Plus, Mail, Phone, Building2, Users } from 'lucide-react';
import { formatCurrency, getInitials } from '../../lib/utils';

const mockContacts = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@pensionfund.com',
    phone: '+1 (555) 123-4567',
    company: 'Pension Fund ABC',
    position: 'Chief Investment Officer',
    type: 'investor' as const,
    status: 'active' as const,
    aum: 500000000,
    lastContact: new Date('2024-01-15'),
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'mchen@endowment.edu',
    phone: '+1 (555) 987-6543',
    company: 'University Endowment',
    position: 'Portfolio Manager',
    type: 'investor' as const,
    status: 'active' as const,
    aum: 750000000,
    lastContact: new Date('2024-01-12'),
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily@familyoffice.com',
    phone: '+1 (555) 456-7890',
    company: 'Rodriguez Family Office',
    position: 'Investment Director',
    type: 'prospect' as const,
    status: 'prospect' as const,
    aum: 250000000,
    lastContact: new Date('2024-01-10'),
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'status-badge status-active';
    case 'prospect':
      return 'status-badge status-prospect';
    default:
      return 'status-badge status-inactive';
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'investor':
      return 'status-badge type-investor';
    case 'prospect':
      return 'status-badge type-prospect';
    case 'consultant':
      return 'status-badge type-consultant';
    default:
      return 'status-badge status-inactive';
  }
};

export default function ContactList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const filteredContacts = mockContacts.filter(contact => {
    const matchesSearch = 
      contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all' || contact.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-full bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-6">
        <div className="page-header">
          <div>
            <h1 className="page-title">Contacts</h1>
            <p className="text-slate-600 mt-1">Manage your investor relationships and prospects</p>
          </div>
          <button className="btn-primary flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add Contact
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-card border border-slate-200 p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search contacts..."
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
                <option value="investor">Investors</option>
                <option value="prospect">Prospects</option>
                <option value="consultant">Consultants</option>
                <option value="service_provider">Service Providers</option>
              </select>
            </div>
          </div>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContacts.map((contact) => (
            <div key={contact.id} className="card card-body hover:shadow-elevated transition-all duration-200 cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-brand-600 rounded-full flex items-center justify-center text-white font-semibold shadow-sm">
                    {getInitials(contact.firstName, contact.lastName)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-lg">
                      {contact.firstName} {contact.lastName}
                    </h3>
                    <p className="text-sm text-slate-600">{contact.position}</p>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className={getStatusColor(contact.status)}>
                    {contact.status}
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-slate-600">
                  <Building2 className="w-4 h-4 mr-3 text-slate-400" />
                  <span className="truncate">{contact.company}</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <Mail className="w-4 h-4 mr-3 text-slate-400" />
                  <span className="truncate">{contact.email}</span>
                </div>
                {contact.phone && (
                  <div className="flex items-center text-sm text-slate-600">
                    <Phone className="w-4 h-4 mr-3 text-slate-400" />
                    <span>{contact.phone}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div>
                  <span className={getTypeColor(contact.type)}>
                    {contact.type}
                  </span>
                </div>
                {contact.aum && (
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">
                      {formatCurrency(contact.aum)}
                    </p>
                    <p className="text-xs text-slate-500">AUM</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredContacts.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-card border border-slate-200">
            <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No contacts found</h3>
            <p className="text-slate-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}