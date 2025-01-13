import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Plus } from 'lucide-react';
import { ShipmentCard } from '../shipment/ShipmentCard';
import { ShipmentStats } from '../shipment/ShipmentStats';
import { ShipmentInterface, ShipmentStatus } from '../../interfaces/InterfaceFull';
import { GetAllShipment, GetShipmentStatus } from '../../services/https';
import { message } from 'antd';
import dayjs from 'dayjs'; // For date formatting

const ShipmentList = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [shipmentStatus, setShipmentStatus] = useState<ShipmentStatus[]>([]);
  const [messageApi] = message.useMessage();
  const [shipments, setShipments] = useState<ShipmentInterface[]>([]);

  const handleDeleteShipment = (shipmentId: number) => {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      setShipments(shipments.filter(shipment => shipment.ID !== shipmentId));
    }
  };

  // const getStatusType = (shipStatus: ShipmentStatus): 'pending' | 'in-transit' | 'delivered' => {
  //   const status = shipStatus.ShipName.toLowerCase();
  //   if (status === 'in transit') return 'in-transit';
  //   if (status === 'delivered') return 'delivered';
  //   return 'pending';
  // };

  // if (shipments.length > 0 && shipments[0].ShipStatus && shipments[0].ShipStatus.ShipName) {
  //   console.log("getStatusType:", getStatusType(shipments[0].ShipStatus));
  // } else {
  //   console.log("No shipments available or missing ShipStatus/ShipName.");
  // }
  
  
  const getShipment = async () => {
    try {
      const res = await GetAllShipment();
      if (res.status === 200) {
        // Map over the shipments to transform the data
        const updatedShipments = res.data.map((shipment: ShipmentInterface) => ({
          ...shipment,
          ShipStatus: {
            ...shipment.ShipStatus,
            ShipName: shipment.ShipStatus.ShipName, // Map `ship_name` to `ShipName`
          },
          DeliveryDate: dayjs(shipment.DeliveryDate).format('YYYY-MM-DD'), // Format the delivery date
        }));
        setShipments(updatedShipments);
      } else {
        setShipments([]);
        messageApi.open({
          type: "error",
          content: res.data.error || "An error occurred while fetching shipments.",
        });
      }
    } catch (error) {
      setShipments([]);
      messageApi.open({
        type: "error",
        content: "Failed to fetch shipments. Please try again later.",
      });
    }
  };

  const getShipmentStatus = async () => {
    try {
        const res = await GetShipmentStatus();
        if (res.status === 200) {
            // Map ShipName from API response
            const updatedStatuses = res.data.map((status: any) => ({
                ...status,
                ShipName: status.ShipName, // Keep or transform ShipName as needed
            }));
            setShipmentStatus(updatedStatuses);
        } else {
            setShipmentStatus([]);
            messageApi.open({
                type: "error",
                content: res.data?.error || "เกิดข้อผิดพลาดในการดึงสถานะออเดอร์",
            });
        }
    } catch (error) {
        setShipmentStatus([]);
        messageApi.open({
            type: "error",
            content: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
        });
    }
};

  
  useEffect(() => {
    getShipment();
    getShipmentStatus();
  }, []);
  console.log("shipmentStatus:", shipmentStatus);
  
  console.log("shipments:", shipments);

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-600 mb-2">Shipment Management</h1>
            <p className="text-blue-600">Track and manage your warehouse shipments</p>
          </div>
          <button 
            onClick={() => navigate('/shipment/newshipment')}
            className="mt-4 md:mt-0 flex items-center space-x-2 bg-blue-700 hover:text-zinc-300 text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <Plus className="w-5 h-5" />
            <span>New Shipment</span>
          </button>
        </div>

        <ShipmentStats />

        <div className="mt-12 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-5 h-5" />
              <input
                type="text"
                placeholder="Search shipments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-black rounded-lg text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-zinc-100 rounded-lg text-black hover:bg-zinc-300 transition-colors duration-200">
              <Filter className="w-5 h-5" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shipments.map((shipment) => (
            <ShipmentCard
            key={shipment.ID}
            number={shipment.Number}
            status={shipment.ShipStatus.ShipName}
            destination={shipment.Employee.E_FirstName}
            date={shipment.DeliveryDate}
            items={shipment.Quantity}// แสดง 0 หากไม่มีข้อมูล
            onDelete={() => handleDeleteShipment(shipment.ID!)}
        />
            
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShipmentList;
