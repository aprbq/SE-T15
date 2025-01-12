import React from 'react';
import { OrderInterface } from '../../interfaces/InterfaceFull';
import { SelectedOrderCard } from './SelectedOrderCard';

interface SelectedOrdersListProps {
  orders: OrderInterface[];
  onRemoveOrder: (order: OrderInterface) => void;
  emptyMessage: string;
}

export const SelectedOrdersList: React.FC<SelectedOrdersListProps> = ({
  orders,
  onRemoveOrder,
  emptyMessage
}) => {
  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-white/60">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {orders.map((order) => (
        <SelectedOrderCard
          key={order.ID}
          order={order}
          onRemove={onRemoveOrder}
        />
      ))}
    </div>
  );
};