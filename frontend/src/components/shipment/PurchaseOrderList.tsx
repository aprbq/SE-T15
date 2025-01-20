import React from 'react';
import { OrderInterface } from '../../interfaces/InterfaceFull';
import { PurchaseOrderCard } from './PurchaseOrderCard';

interface PurchaseOrderListProps {
  orders: OrderInterface[];
  onOrderAction: (order: OrderInterface) => void;
  actionType: 'add' | 'remove';
  emptyMessage: string;
}

export const PurchaseOrderList: React.FC<PurchaseOrderListProps> = ({
  orders,
  onOrderAction,
  actionType,
  emptyMessage
}) => {
  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-black bg-zinc-50 rounded-lg shadow-sm">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 border-black ">
      {orders.map((order) => (
        <PurchaseOrderCard
          key={order.ID}
          order={order}
          onAction={onOrderAction}
          actionType={actionType}

        />
      ))}
    </div>
  );
}