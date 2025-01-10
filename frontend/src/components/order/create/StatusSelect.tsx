import React from 'react';
import { ArrowUpZA  } from 'lucide-react';
import { OrderStatusInterface } from '../../../interfaces/InterfaceFull';

interface StatusSelectProps {
  status: OrderStatusInterface[];
  selectedStatusId: string;  // Update to string to match the value of the `select`
  onSelectStatus: (statusId: string) => void;  // Expect string as input
}

export const StatusSelect: React.FC<StatusSelectProps> = ({
  status,
  selectedStatusId,
  onSelectStatus
}) => {
  return (
    <>
      <div className="flex items-center gap-2 mb-2">
        <ArrowUpZA   className="w-5 h-5 text-blue-600" />
        <h2 className="font-medium">Select Status</h2>
      </div>
      <select
        value={selectedStatusId || ""}  // Ensure it defaults to an empty string if null
        onChange={(e) => onSelectStatus(e.target.value)}  // Pass string value
        className="w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select a status</option>
        {status.map((status) => (
          <option key={status.ID} value={status.ID}>  {/* Ensure ID is a string */}
            {status.OrderName}
          </option>
        ))}
      </select>
    </>
  );
}

