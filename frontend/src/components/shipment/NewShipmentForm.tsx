import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { InputField } from './forms/InputField';
import { SelectField } from './forms/SelectField';

interface ShipmentFormData {
  destination: string;
  items: string;
  weight: string;
  status: string;
  carrier: string;
  notes: string;
}

const initialFormData: ShipmentFormData = {
  destination: '',
  items: '',
  weight: '',
  status: '',
  carrier: '',
  notes: ''
};

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-transit', label: 'In Transit' },
  { value: 'delivered', label: 'Delivered' }
];

const carrierOptions = [
  { value: 'fedex', label: 'FedEx' },
  { value: 'ups', label: 'UPS' },
  { value: 'dhl', label: 'DHL' }
];

export const NewShipmentForm: React.FC = () => {
  const [formData, setFormData] = useState<ShipmentFormData>(initialFormData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const updateField = (field: keyof ShipmentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="bg-black rounded-xl p-8 border border-black">
        <div className="flex items-center space-x-3 mb-6">
          <Package className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-blue-500">Create New Shipment</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-black border-8">
          <InputField
            label="Destination"
            value={formData.destination}
            onChange={(value) => updateField('destination', value)}
            placeholder="Enter destination address"
            required
          />

          <InputField
            label="Number of Items"
            type="number"
            value={formData.items}
            onChange={(value) => updateField('items', value)}
            required
          />

          <InputField
            label="Weight (kg)"
            type="number"
            value={formData.weight}
            onChange={(value) => updateField('weight', value)}
            required
          />

          <SelectField
            label="Status"
            value={formData.status}
            onChange={(value) => updateField('status', value)}
            options={statusOptions}
            required
          />

          <SelectField
            label="Carrier"
            value={formData.carrier}
            onChange={(value) => updateField('carrier', value)}
            options={carrierOptions}
            required
          />

          <div className="md:col-span-2">
            <InputField
              label="Notes"
              value={formData.notes}
              onChange={(value) => updateField('notes', value)}
              placeholder="Add any additional notes..."
            />
          </div>
        </div>

        <div className="flex justify-end mt-6 space-x-4">
          <button
            type="button"
            onClick={() => setFormData(initialFormData)}
            className="px-4 py-2 text-white/80 hover:text-white transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors duration-200"
          >
            Create Shipment
          </button>
        </div>
      </div>
    </form>
  );
};