import React, { useState, useMemo, useEffect } from 'react';
import { Plus, FileText, Receipt, ArrowRightFromLine, Trash2 } from 'lucide-react';
import { message } from "antd";
import { GetAllShipment, GetShipmentStatus } from "../../services/https";
import { Link } from 'react-router-dom';
import { StatusBadge } from '../../components/order/create/StatusBadge';
import { SearchShip } from './searchship';
//import { Order } from '../interfaces/order'
import { ShipmentInterface, FilterOptions, ShipmentStatus } from '../../interfaces/InterfaceFull';
//const { confirm } = Modal;

const Shipment: React.FC = () => {
  const [filters, setFilters] = useState<FilterOptions>({
    status: '',
    search: ''
  });
  const [shipment, setShipment] = useState<ShipmentInterface[]>([]);
  const [shipmentStatus, setShipStatus] = useState<ShipmentStatus[]>([]);
  const [loading, setLoading] = useState(false);
  const [messageApi] = message.useMessage();
  const filteredOrders = useMemo(() => {
    return shipment.filter(shipment => {
      const matchesSearch =
        shipment.Number.toLowerCase().includes(filters.search.toLowerCase()) ||
        shipment.ShipStatus?.ShipName.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status
        ? shipment.ShipStatus?.ShipName.toLowerCase() === filters.status.toLowerCase()
        : true;
      return matchesSearch && matchesStatus;
    });
  }, [filters, shipment]);
  
  const getShipment = async () => {
    let res = await GetAllShipment();
    if (res.status === 200) {
      // Map over the orders to rename `order_name` to `OrderName`
      const updatedShipment = res.data.map((shipment: any) => ({
        ...shipment,
        ShipStatus: {
          ...shipment.ShipStatus,
          ShipName: shipment.ShipStatus?.ship_name || 'Unknown', // Rename field
        },
      }));
      setShipment(updatedShipment);
    } else {
      setShipment([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };
  
  const getShipmenttatus = async () => {
    let res = await GetShipmentStatus();
    if (res.status === 200) {
      // Map order_name to OrderName
      const updatedShipment = res.data.map((shipment: any) => ({
        ...shipment,
        ShipName: shipment.ship_name || 'Unknown', // Adjust mapping here
      }));
      
      
      setShipStatus(updatedShipment);
    } else {
      setShipStatus([]);
      messageApi.open({
        type: "error",
        content: "เกิดข้อผิดพลาดในการดึงสถานะออเดอร์",
      });
    }
  };

  // const deleteOrderById = async (id: string) => {
  //   let res = await DeleteOrderById(id);
  //   if (res.status == 200) {
  //     message.success("Delete order successfully");
  //     await getOrder();
  //   } else {
  //     message.success("Delete order fail!");
  //   }
  // };

  // const showDeleteConfirm = (id: string, order: OrderInterface) => {
  //   confirm({
  //     title: `คุณแน่ใจหรือว่าต้องการลบ "${order.Number}"`,
  //     content: "การลบจะไม่สามารถยกเลิกได้",
  //     okText: "ยืนยัน",
  //     okType: "danger",
  //     cancelText: "ยกเลิก",
  //     onOk() {
  //       deleteOrderById(id);
  //     },
  //     onCancel() {
  //       console.log("ยกเลิกการลบ");
  //     },
  //   });
  // };
  
  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 500)
    getShipment();
    getShipmenttatus();
  }, [filters]); // เพิ่ม `filters` และ `order`
  
  console.log("shipment status: ", shipmentStatus);
  console.log("shipment all: ", shipment);
  
  return (
    <> { loading ? 
      <div className="loading-overlay">
        <img src={"../../../src/assets/loading.gif"} alt="Loading..." />
      </div> :
      <div className="min-h-screen bg-white text-primary-dark">
        {/* Main Content */}
        <div className="ml-16 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-blue-600 bg-clip-text">
                  Shipment Management
                </h1>
                <p className="text-gray-400 mt-1">Manage your warehouse shipments here</p>
              </div>
              <Link
                to="/order/neworder"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg transition-colors hover:bg-blue-700"
              >
                <Plus className="h-5 w-5" />
                New Shipment
              </Link>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <SearchShip 
                value={filters.search}
                onChange={(value) => setFilters(prev => ({ ...prev, search: value }))} 
              />
              <select
                value={filters.status}
                onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
                className="bg-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
              > 
                <option value="">All Status</option>
                {shipmentStatus.map((item) => (
  <option value={item.ShipName} key={item.ID}>
    {item.ShipName}
  </option>
))}

              </select>

            </div>

            {/* Orders Table */}
            <div className="bg-white/5 border border-gray-700 rounded-2xl backdrop-blur-sm overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700 bg-gray">
                    <th className="text-left p-4 text-gray-400 font-medium">#</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Ship Number</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Quantity</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Status</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Created By</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Details</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Edit</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.ID}
                      className="border-b border-gray-700/50 hover:bg-white/5 transition-colors"
                    >
                      {/* Order ID */}
                      <td className="p-4 font-mono text-sm">#{order.ID}</td>

                      {/* Order Number */}
                      <td className="p-4">
                        <div>
                          <div className="font-medium">{order.Number}</div>
                          <div className="text-sm text-gray-400 flex items-center space-x-2">
                            <ArrowRightFromLine className="h-4 w-4" />
                            <span>eiei</span>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="p-4">
                        <span className="font-semibold"></span>
                        {order.Quantity.toFixed(2)}
                      </td>

                      {/* Status */}
                      <td className="p-4">
                        <StatusBadge status={order.ShipStatus.ShipName || 'Unknown'} />
                      </td>

                      {/* Created By */}
                      <td className="p-4">
                        {order.Employee.E_FirstName} {order.Employee.E_LastName}
                      </td>

                      {/* Details */}
                      <td className="p-4">
                        <Link to={`/order/${order.ID}`} className="flex items-center">
                          <FileText />
                        </Link>
                      </td>

                      <td className="p-4">
                        <Link to={`/order/edit/${order.ID}`} className="flex items-center">
                          <Receipt />
                        </Link>
                      </td>

                      <td className="p-4">
                        <button
                          //onClick={() => showDeleteConfirm(order.ID?.toString() || '', order)}
                          className="flex items-center hover:text-red-600"
                        >
                          <Trash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    }
    </>
  );
};

export default Shipment;
