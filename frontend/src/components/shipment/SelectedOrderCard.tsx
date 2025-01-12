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
    <div className="flex items-center justify-between bg-white/10 backdrop-blur-lg rounded-lg p-3 border border-white/20 hover:bg-white/15 transition-all duration-200">
      <div className="flex items-center space-x-3">
        <Package className="w-4 h-4 text-cyan-400" />
        <div>
          <div className="text-white/80 font-medium text-sm">{order.Number}</div>
          <div className="text-white/60 text-xs">{order.Customer.FirstName}</div>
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