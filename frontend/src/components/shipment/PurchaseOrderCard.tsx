import React, { useState } from 'react';
import { Package, Calendar, User, Plus, Trash2, Box } from 'lucide-react';
import { OrderInterface } from '../../interfaces/InterfaceFull';
import { formatDate } from '../../utils/dateUtils';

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
  console.log("order: ", order);

  // Convert the CreatedAt string to a Date object
  const createdAtDate = new Date(order.CreatedAt);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-white backdrop-blur-lg rounded-xl p-4 shadow-lg hover:bg-slate-100 hover:shadow-2xl transition-shadow duration-300 border border-blue-500 cursor-pointer"
    >
      {isHovered && (
        <button
          onClick={() => onAction(order)}
          className={`absolute top-2 right-2 p-1.5 rounded-lg transition-all duration-200 ${actionType === 'add'
            ? 'bg-blue-500 hover:bg-blue-600'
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
        <Package className="w-5 h-5 text-blue-600" />
        <span className="text-blue-600 font-medium text-lg">#{order.Number}</span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-black text-sm">
          <User className="w-3.5 h-3.5" />
          <span>{order.Customer.FirstName} {order.Customer.LastName}</span>
        </div>
        <div className="flex items-center space-x-2 text-black text-sm">
          <Calendar className="w-3.5 h-3.5" />
          <span>{formatDate(createdAtDate)}</span>
        </div>
        <div className="flex items-center space-x-2 text-black text-sm">
          <Box className="w-3.5 h-3.5" />
          <span>{totalItems} items</span>
        </div>
        <div className="mt-2 text-sm">
          <div className="text-black font-medium">Price: ${order.Price.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
