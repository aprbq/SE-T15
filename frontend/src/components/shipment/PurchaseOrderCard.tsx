import React, { useState } from 'react';
import { Package, Calendar, User, Plus, Trash2, Box } from 'lucide-react';
import { OrderInterface } from '../../interfaces/InterfaceFull';

interface PurchaseOrderCardProps {
  order: OrderInterface;
  onAction: (order: OrderInterface) => void;
  actionType: 'add' | 'remove';
}

export const PurchaseOrderCard: React.FC<PurchaseOrderCardProps> = ({
  order,
  onAction,
  actionType,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const totalItems = order.OrderItem.reduce((sum, item) => sum + item.Quantity, 0);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 transition-all duration-300 hover:bg-white/15"
    >
      {isHovered && (
        <button
          onClick={() => onAction(order)}
          className={`absolute top-2 right-2 p-1.5 rounded-lg transition-all duration-200 ${
            actionType === 'add' 
              ? 'bg-cyan-500 hover:bg-cyan-600' 
              : 'bg-red-500 hover:bg-red-600'
          }`}
        >
          {actionType === 'add' ? (
            <Plus className="w-4 h-4 text-white" />
          ) : (
            <Trash2 className="w-4 h-4 text-white" />
          )}
        </button>
      )}
      
      <div className="flex items-center space-x-2 mb-3">
        <Package className="w-4 h-4 text-cyan-400" />
        <span className="text-white/80 font-medium text-sm">{order.Number}</span>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-white/70 text-sm">
          <User className="w-3.5 h-3.5" />
          <span>{order.Customer.FirstName}</span>
        </div>
        <div className="flex items-center space-x-2 text-white/70 text-sm">
          <Calendar className="w-3.5 h-3.5" />
          <span>{order.Shipment.DeliveryDate}</span>
        </div>
        <div className="flex items-center space-x-2 text-white/70 text-sm">
          <Box className="w-3.5 h-3.5" />
          <span>{totalItems} items</span>
        </div>
        <div className="mt-2 text-sm">
          <div className="text-white/60">Status: {order.OrderStatus.OrderName}</div>
          <div className="text-white/60">Price: ${order.Price.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}