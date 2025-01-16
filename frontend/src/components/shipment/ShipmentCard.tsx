import React, { useState } from 'react';
import { Package, Calendar, User, Truck, Trash2 } from 'lucide-react';

interface ShipmentCardProps {
  number: string;
  status: string;
  destination: string;
  date: string;
  items: number;
  onDelete?: () => void;
  onEditStatus?: () => void;
  onDetails?: () => void;
}

const statusColors = {
  'pending': 'bg-yellow-500',
  'in-transit': 'bg-blue-500',
  'delivered': 'bg-green-500',
};

const statusLabels = {
  'pending': 'Pending',
  'in-transit': 'In Transit',
  'delivered': 'Delivered',
};

export const ShipmentCard: React.FC<ShipmentCardProps> = ({
  number,
  status,
  destination,
  date,
  items,
  onDelete,
  onEditStatus,
  onDetails,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusColor = (status: string) =>
    statusColors[status as keyof typeof statusColors] || 'bg-gray-500';

  const getStatusLabel = (status: string) =>
    statusLabels[status as keyof typeof statusLabels] || 'Unknown';

  return (
    <div
      className="relative bg-zinc-100 backdrop-blur-lg rounded-xl p-6 hover:bg-zinc-300 transition-all duration-300 border border-black"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2 text-lg">
          <Package className="w-5 h-5 text-blue-600" />
          <button onClick={onDetails}>  
            <span className="text-blue-700 font-medium " >#{number}</span>
          </button>
          
        </div>
        <button onClick={onEditStatus}>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
              status
            )} bg-opacity-20 text-black`}
          >
            {getStatusLabel(status)}
          </span>
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-3 text-black">
          <User className="w-4 h-4" />
          <span>{destination}</span>
        </div>
        <div className="flex items-center space-x-3 text-black">
          <Calendar className="w-4 h-4" />
          <span>{date === '0001-01-01' ? 'ยังจัดส่งไม่สำเร็จ' : date}</span>
        </div>
        <div className="flex items-center space-x-3 text-black">
          <Truck className="w-4 h-4" />
          <span>{items} items</span>
        </div>
      </div>

      {isHovered && onDelete && (
        <div className="absolute bottom-4 right-4">
          <button
            onClick={onDelete}
            className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500 transition-colors duration-200"
            title="Delete shipment"
          >
            <Trash2 className="w-4 h-4 text-white" />
          </button>
        </div>
      )}
    </div>
  );
};
