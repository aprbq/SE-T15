import React, { useEffect, useState } from 'react';
import { ArrowUpZA  } from 'lucide-react';
import { ShipmentInterface, ShipmentStatus } from '../../interfaces/InterfaceFull';

interface StatusSelectProps {
  status: ShipmentStatus[];
  shipment: ShipmentInterface | null;
  selectedStatusId: string;  // Update to string to match the value of the `select`
  onSelectStatus: (statusId: string) => void;  // Expect string as input
}

export const StatusSelect: React.FC<StatusSelectProps> = ({
  status,
  shipment,
  selectedStatusId,
  onSelectStatus,
}) => {
  const [defaultStatusId, setDefaultStatusId] = useState<string>("");

  useEffect(() => {
    if (!selectedStatusId && status.length > 0 && shipment) {
      setDefaultStatusId(String(shipment.ShipStatus.ShipName)); // ใช้ ID ของ `order` เป็นค่าเริ่มต้น
      onSelectStatus(String(status[0].ID));
    }
  }, [status, selectedStatusId, shipment, onSelectStatus]);
  
  console.log("shipment status select: ",selectedStatusId);
  
  return (
    <>
      <div className="flex items-center gap-2 mb-2">
        <ArrowUpZA className="w-5 h-5 text-blue-600" />
        <h2 className="font-medium">Select Status</h2>
      </div>
      <select
        value={selectedStatusId || defaultStatusId || ""}
        onChange={(e) => onSelectStatus(e.target.value)}
        className="w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select a status</option>
        {status.map((status) => (
          <option key={status.ID} value={status.ID}>
            {status.ShipName}
          </option>
        ))}
      </select>
    </>
  );
};

