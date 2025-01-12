import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { OrderInterface } from "../../../interfaces/InterfaceFull";
import { PurchaseOrderList } from '../PurchaseOrderList';
import { SelectedOrdersList } from '../SelectedOrdersList';
import { mockOrders } from '../../../data/mockData';

const NewShipment: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<OrderInterface[]>([]);

  const filteredOrders = mockOrders.filter(order => 
    !selectedOrders.find(selected => selected.ID === order.ID) &&
    (order.Number.toLowerCase().includes(searchQuery.toLowerCase()) ||
     order.Customer.FirstName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAddOrder = (order: OrderInterface) => {
    setSelectedOrders([...selectedOrders, order]);
  };

  const handleRemoveOrder = (order: OrderInterface) => {
    setSelectedOrders(selectedOrders.filter(o => o.ID !== order.ID));
  };

  const handleCreateShipment = () => {
    if (selectedOrders.length === 0) {
      alert('Please select at least one order');
      return;
    }
    console.log('Creating shipment with orders:', selectedOrders);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">Create New Shipment</h1>
          <p className="text-blue-400">Select orders to include in the shipment</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Available Orders */}
          <div>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-black mb-4">Available Orders</h2>
              <div className="relative max-w-md mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-black rounded-lg text-white placeholder-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="rounded-xl p-4">
                <PurchaseOrderList
                  orders={filteredOrders}
                  onOrderAction={handleAddOrder}
                  actionType="add"
                  emptyMessage="No available orders found"
                />
              </div>
            </div>
          </div>

          {/* Selected Orders */}
          <div>
            <h2 className="text-xl font-semibold text-black mb-4">Selected Orders</h2>
            <div className="bg-zinc-100 rounded-xl p-4">
              <SelectedOrdersList
                orders={selectedOrders}
                onRemoveOrder={handleRemoveOrder}
                emptyMessage="No orders selected"
              />
            </div>
          </div>
        </div>

        <div className="fixed bottom-8 right-8">
          <button
            onClick={handleCreateShipment}
            disabled={selectedOrders.length === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg text-black transition-all duration-200
              ${selectedOrders.length > 0 
                ? 'bg-blue-500 hover:bg-blue-600' 
                : 'bg-gray-500 cursor-not-allowed'}`}
          >
            <span>Create Shipment</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewShipment;