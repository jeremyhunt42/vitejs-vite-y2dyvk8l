import { useState } from 'react';
import { X, Target, Building2, DollarSign, Calendar } from 'lucide-react';

interface AddOpportunityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (opportunity: any) => void;
}

const mockContacts = [
  { id: '1', name: 'Sarah Johnson', company: 'Pension Fund ABC' },
  { id: '2', name: 'Michael Chen', company: 'University Endowment' },
  { id: '3', name: 'Emily Rodriguez', company: 'Family Office' },
];

const mockFunds = [
  { id: '1', name: 'Credit Opportunities Fund' },
  { id: '2', name: 'Long/Short Credit Fund' },
  { id: '3', name: 'Private Credit SMA' },
  { id: '4', name: 'Distressed Credit Fund' },
  { id: '5', name: 'High Yield Credit Fund' },
  { id: '6', name: 'Multi-Strategy Credit Fund' },
];

const stages = [
  { id: 'committed', name: '0 - Committed' },
  { id: 'finish_line', name: '1 - Finish Line/Expectation' },
  { id: 'ongoing_diligence', name: '2 - Ongoing Diligence' },
  { id: 'office_visit', name: '3 - Office Visit/Engaged in Process' },
  { id: 'open_dialogue_active', name: '4 - Open Dialogue (Active)' },
  { id: 'open_dialogue', name: '4 - Open Dialogue' },
  { id: 'initial_meeting', name: '5 - Initial Meeting/Call' },
  { id: 'prospecting', name: '6 - Prospecting' },
  { id: 'pass', name: '7 - Pass' },
];

export default function AddOpportunityModal({ isOpen, onClose, onSubmit }: AddOpportunityModalProps) {
  const [formData, setFormData] = useState({
    product: '',
    oppName: '',
    investor: '',
    representative: '',
    contactId: '',
    fundId: '',
    stage: 'prospecting' as const,
    expectedAmount: '',
    probability: '0',
    weightedEst: '',
    primaryContact: '',
    nextSteps: '',
    primaryLocationCountry: 'USA',
    investorType: 'Pension',
    primaryLocationState: '',
    expectedCloseDate: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedContact = mockContacts.find(c => c.id === formData.contactId);
    const selectedFund = mockFunds.find(f => f.id === formData.fundId);
    
    onSubmit({
      ...formData,
      id: Date.now().toString(),
      contactName: selectedContact?.name || formData.investor,
      company: selectedContact?.company || formData.investor,
      fundName: selectedFund?.name || formData.product,
      expectedAmount: parseInt(formData.expectedAmount),
      probability: parseInt(formData.probability),
      weightedEst: parseInt(formData.weightedEst || '0'),
      expectedCloseDate: new Date(formData.expectedCloseDate),
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    setFormData({
      product: '',
      oppName: '',
      investor: '',
      representative: '',
      contactId: '',
      fundId: '',
      stage: 'prospecting',
      expectedAmount: '',
      probability: '0',
      weightedEst: '',
      primaryContact: '',
      nextSteps: '',
      primaryLocationCountry: 'USA',
      investorType: 'Pension',
      primaryLocationState: '',
      expectedCloseDate: '',
      notes: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Add New Opportunity</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product *
              </label>
              <select
                required
                value={formData.product}
                onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                className="input-field"
              >
                <option value="">Select a product</option>
                <option value="Credit Opportunities Fund">Credit Opportunities Fund</option>
                <option value="Long/Short Credit Fund">Long/Short Credit Fund</option>
                <option value="Private Credit SMA">Private Credit SMA</option>
                <option value="Distressed Credit Fund">Distressed Credit Fund</option>
                <option value="High Yield Credit Fund">High Yield Credit Fund</option>
                <option value="Multi-Strategy Credit Fund">Multi-Strategy Credit Fund</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Representative *
              </label>
              <input
                type="text"
                required
                value={formData.representative}
                onChange={(e) => setFormData({ ...formData, representative: e.target.value })}
                className="input-field"
                placeholder="Enter representative name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Opportunity Name *
            </label>
            <input
              type="text"
              required
              value={formData.oppName}
              onChange={(e) => setFormData({ ...formData, oppName: e.target.value })}
              className="input-field"
              placeholder="Enter opportunity name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Investor *
            </label>
            <input
              type="text"
              required
              value={formData.investor}
              onChange={(e) => setFormData({ ...formData, investor: e.target.value })}
              className="input-field"
              placeholder="Enter investor name"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Building2 className="w-4 h-4 inline mr-1" />
                Contact (Optional)
              </label>
              <select
                value={formData.contactId}
                onChange={(e) => setFormData({ ...formData, contactId: e.target.value })}
                className="input-field"
              >
                <option value="">Select a contact</option>
                {mockContacts.map((contact) => (
                  <option key={contact.id} value={contact.id}>
                    {contact.name} - {contact.company}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fund (Optional)
              </label>
              <select
                value={formData.fundId}
                onChange={(e) => setFormData({ ...formData, fundId: e.target.value })}
                className="input-field"
              >
                <option value="">Select a fund</option>
                {mockFunds.map((fund) => (
                  <option key={fund.id} value={fund.id}>
                    {fund.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pipeline Stage
              </label>
              <select
                value={formData.stage}
                onChange={(e) => setFormData({ ...formData, stage: e.target.value as any })}
                className="input-field"
              >
                {stages.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    {stage.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Probability (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.probability}
                onChange={(e) => setFormData({ ...formData, probability: e.target.value })}
                className="input-field"
                placeholder="25"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" />
                Weighted Estimate ($)
              </label>
              <input
                type="number"
                value={formData.weightedEst}
                onChange={(e) => setFormData({ ...formData, weightedEst: e.target.value })}
                className="input-field"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Contact
              </label>
              <input
                type="text"
                value={formData.primaryContact}
                onChange={(e) => setFormData({ ...formData, primaryContact: e.target.value })}
                className="input-field"
                placeholder="Enter primary contact name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Investor Type
              </label>
              <select
                value={formData.investorType}
                onChange={(e) => setFormData({ ...formData, investorType: e.target.value })}
                className="input-field"
              >
                <option value="Pension">Pension</option>
                <option value="OCIO">OCIO</option>
                <option value="Consultant">Consultant</option>
                <option value="Endowment">Endowment</option>
                <option value="Foundation">Foundation</option>
                <option value="Insurance">Insurance</option>
                <option value="Family Office">Family Office</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <input
                type="text"
                value={formData.primaryLocationCountry}
                onChange={(e) => setFormData({ ...formData, primaryLocationCountry: e.target.value })}
                className="input-field"
                placeholder="USA"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State
              </label>
              <input
                type="text"
                value={formData.primaryLocationState}
                onChange={(e) => setFormData({ ...formData, primaryLocationState: e.target.value })}
                className="input-field"
                placeholder="CA"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" />
                Expected Amount ($)
              </label>
              <input
                type="number"
                value={formData.expectedAmount}
                onChange={(e) => setFormData({ ...formData, expectedAmount: e.target.value })}
                className="input-field"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Expected Close Date
              </label>
              <input
                type="date"
                value={formData.expectedCloseDate}
                onChange={(e) => setFormData({ ...formData, expectedCloseDate: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Next Steps
            </label>
            <textarea
              value={formData.nextSteps}
              onChange={(e) => setFormData({ ...formData, nextSteps: e.target.value })}
              className="input-field"
              rows={2}
              placeholder="Next steps for this opportunity..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Additional notes about this opportunity..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              Add Opportunity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}