import React from 'react';
import { Package, X } from 'lucide-react';
import { OrderInterface } from '../../interfaces/InterfaceFull';

interface SelectedOrderCardProps {
  order: OrderInterface;
  onRemove: (order: OrderInterface) => void;
}

export const SelectedOrderCard: React.FC<SelectedOrderCardProps> = ({
  order,
  onRemove,
}) => {
  return (
    <div className="flex items-center justify-between bg-white backdrop-blur-lg rounded-lg p-3 border border-black hover:bg-zinc-300 transition-all duration-200">
      <div className="flex items-center space-x-3">
        <Package className="w-4 h-4 text-blue-600" />
        <div>
          <div className="text-blue-600 font-medium text-sm">#{order.Number}</div>
          <div className="text-blue-600 text-xs">{order.Customer.FirstName}{" "}{order.Customer.LastName}</div>
        </div>
      </div>
      <button
        onClick={() => onRemove(order)}
        className="p-1.5 rounded-md hover:bg-red-500/20 text-red-400 transition-colors duration-200"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};