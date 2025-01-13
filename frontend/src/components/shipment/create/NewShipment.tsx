import React, { useEffect, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { OrderInterface, ShipmentInterface } from "../../../interfaces/InterfaceFull";
import { PurchaseOrderList } from '../PurchaseOrderList';
import { useNavigate } from 'react-router-dom';
import { SelectedOrdersList } from '../SelectedOrdersList';
import axios from 'axios';
//import { mockOrders } from '../../../data/mockData';
import { GetOrderWithNoShipment, CreateShipment } from '../../../services/https';
import { message } from 'antd';

const NewShipment: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [messageApi] = message.useMessage();
  const [loading, setLoading] = useState(false);
  const accountid = localStorage.getItem("id");
  const navigate = useNavigate(); // Initialize navigate
  const [selectedOrders, setSelectedOrders] = useState<OrderInterface[]>([]);
  const [orders, setOrders] = useState<OrderInterface[]>([]); 

  const filteredOrders = orders.filter(order => 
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

  const onFinish = async (value: Partial<OrderInterface>) => {
    const payload = {
      ...value,
      Number: "S0000007",
      DeliveryDate: null,
      Quantity: 2,
      ShipStatusID: 1,
      EmployeeID: Number(accountid),
    };
    console.log("payload: ", payload);
    
    try {
      const res = await CreateShipment(payload as any);
      
      if (res.status === 200) {
        message.success("Create shipment successfully");
        setSelectedOrders([]);
        navigate('/shipment');
      } else {
        message.error("Create shipment error");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        // Axios-specific error
        console.error("API Response Error:", error.response?.data || error.message);
        message.error(`Create shipment failed: ${error.response?.data?.error || error.message}`);
      } else {
        // General error
        console.error("Unexpected Error:", error);
        message.error("Create shipment failed: An unknown error occurred");
      }
    }
  };
  

  const handleCreateShipment = () => {
    if (selectedOrders.length === 0) {
      alert('Please select at least one order');
      return;
    }
    //console.log('Creating shipment with orders:', selectedOrders);
    const value: Partial<OrderInterface> = {
            // Include any default values required by OrderSaveInterface
        };
    
    onFinish(value);
  };

  const getOrderWithNoShipment = async () => {
    try {
      const res = await GetOrderWithNoShipment();
      if (res.status === 200) {
        // Map over the shipments to transform the data
        setOrders(res.data);
      } else {
        setOrders([]);
        messageApi.open({
          type: "error",
          content: res.data.error || "An error occurred while fetching shipments.",
        });
      }
    } catch (error) {
      setOrders([]);
      messageApi.open({
        type: "error",
        content: "Failed to fetch shipments. Please try again later.",
      });
    }
  };

  useEffect(() => {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
      }, 500)
      getOrderWithNoShipment();
    }, []);

    console.log("orders: ", orders);
    
  return (
    <> { loading ? 
      <div className="loading-overlay">
        <img src={"../../../src/assets/loading.gif"} alt="Loading..." />
      </div> :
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
                    className="w-full pl-10 pr-4 py-2 bg-white border border-black rounded-lg text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-blue-600"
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
      }
    </>
    );
};

export default NewShipment;