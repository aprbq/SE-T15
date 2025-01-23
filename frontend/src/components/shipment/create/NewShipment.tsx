import React, { useEffect, useState } from 'react';
import { Search, ArrowRight, ArrowLeft } from 'lucide-react';
import { OrderInterface, ShipmentInterface } from "../../../interfaces/InterfaceFull";
import { PurchaseOrderList } from '../PurchaseOrderList';
import { Link, useNavigate } from 'react-router-dom';
import loadinggif from "../../../../src/assets/loading.gif";
import { SelectedOrdersList } from '../SelectedOrdersList';
import axios from 'axios';
//import { mockOrders } from '../../../data/mockData';
import { GetOrderWithNoShipment, CreateShipment, GetShipmentLatest } from '../../../services/https';
import { message } from 'antd';

const NewShipment: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [messageApi] = message.useMessage();
  const [loading, setLoading] = useState(false);
  const accountid = localStorage.getItem("id");
  const [shipmentlatest, setShipmentLatest] = useState<ShipmentInterface[]>([]);
  const navigate = useNavigate(); // Initialize navigate
  const [selectedOrders, setSelectedOrders] = useState<OrderInterface[]>([]);
  const [orders, setOrders] = useState<OrderInterface[]>([]);

  const filteredOrders = orders.filter(order =>
    !selectedOrders.find(selected => selected.ID === order.ID) &&
    (order.Number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.Customer.FirstName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const GenNumber = (shipmentlatest: any) => {
    // ถ้าไม่มี orderlatest 
    if (!shipmentlatest || !shipmentlatest.data || !shipmentlatest.data.Number) {
      console.error("Invalid data received for the latest order.");
      return;
    }

    // ถ้ามี ดึง number ของ shipment ล่าสุดมา
    const lastOrderNumber = shipmentlatest.data.Number;
    console.log("lastOrderNumber: ", lastOrderNumber);

    // ตัด 'S' ออกแล้วแปลงส่วนที่เหลือเป็นตัวเลข
    const numberPart = lastOrderNumber.substring(1);
    const lastNumber = parseInt(numberPart, 10);

    // บวกไป 1
    const newOrderNumber = `S${(lastNumber + 1).toString().padStart(7, '0')}`;

    return newOrderNumber;  // คืนค่าหมายเลขใหม่
  };

  const handleAddOrder = (order: OrderInterface) => {
    setSelectedOrders([...selectedOrders, order]);
  };

  const handleRemoveOrder = (order: OrderInterface) => {
    setSelectedOrders(selectedOrders.filter(o => o.ID !== order.ID));
  };

  const onFinish = async () => {
    const payload = {
      Number: GenNumber(shipmentlatest),
      DeliveryDate: new Date().toISOString(), // ใช้วันที่ที่ถูกต้อง
      Quantity: selectedOrders.length,
      ShipStatusID: 1, // ระบุสถานะการจัดส่ง
      EmployeeID: Number(accountid),
      Order: selectedOrders, // ส่งข้อมูลทั้งหมดของ Order ที่เลือก
    };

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
    onFinish();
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

  const getLatestShipment = async () => {
    let res = await GetShipmentLatest();
    if (res.status === 200) {
      setShipmentLatest(res.data);
    } else {
      setShipmentLatest([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 500)
    getOrderWithNoShipment();
    getLatestShipment();
  }, []);

  return (
    <> {loading ?
      <div className="loading-overlay">
        <img src={loadinggif} alt="Loading..." />
      </div> :
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
            <Link to="/shipment" className="p-2 hover:bg-gray rounded-lg transition-colors">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">Create New Shipment</h1>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-[2.5fr_1fr] gap-8">
            {/* Available Orders */}
            <div>
              <div className="mb-4 mx-4 lg:mx-14">
                <h2 className="text-lg sm:text-xl font-semibold text-blue-500 mb-4">Available Orders</h2>
                <div className="relative max-w-full sm:max-w-md mb-6">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-black rounded-lg text-red-500 placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="rounded-xl p-4 overflow-auto max-h-[60vh]">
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
              <h2 className="text-lg sm:text-xl font-semibold text-blue-500 mb-4">Selected Orders</h2>
              <div className="bg-zinc-100 rounded-xl p-4 overflow-auto max-h-[60vh]">
                <SelectedOrdersList
                  orders={selectedOrders}
                  onRemoveOrder={handleRemoveOrder}
                  emptyMessage="No orders selected"
                />
              </div>
            </div>
          </div>

          {/* Floating Action Button */}
          <div className="absolute bottom-8 right-8 left-8 sm:left-auto sm:right-8 sm:flex sm:justify-end sm:bottom-4">
            <button
              onClick={handleCreateShipment}
              disabled={selectedOrders.length === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg text-black transition-all duration-200
      ${selectedOrders.length > 0
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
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