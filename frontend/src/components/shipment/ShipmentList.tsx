import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { ShipmentCard } from '../shipment/ShipmentCard';
import { ShipmentStats } from '../shipment/ShipmentStats';
import { StatusSelect } from './StatusSelect'; // Import the StatusSelect component
import { ShipmentInterface, ShipmentStatus, CustomerInterface } from '../../interfaces/InterfaceFull';
import { GetAllShipment, GetShipmentStatus, GetAllCustomerOrder, UpdateStatusByShipmentId } from '../../services/https';
import { message, Modal } from 'antd';
import dayjs from 'dayjs'; // For date formatting

const ShipmentList = () => {
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState<CustomerInterface[]>([]); 
  const [shipmentStatus, setShipmentStatus] = useState<ShipmentStatus[]>([]);
  const [messageApi] = message.useMessage();
  const [loading, setLoading] = useState(false);
  const [shipments, setShipments] = useState<ShipmentInterface[]>([]);
  const [selectedStatusId, setSelectedStatusId] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<ShipmentInterface | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState<ShipmentInterface | null>(null);

  const showEditStatus = (shipment: ShipmentInterface) => {
    setSelectedStatus(shipment);
    setIsEditModalVisible(true);
  };

  const handleDeleteShipment = (shipmentId: number) => {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      setShipments(shipments.filter(shipment => shipment.ID !== shipmentId));
    }
  };
  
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

const getCustomerOrder = async () => {
  let res = await GetAllCustomerOrder();
  if (res.status === 200) {
    setCustomers(res.data);
  } else {
    setCustomers([]);
    messageApi.open({
      type: "error",
      content: res.data.error,
    });
  }
};

const handleStatusChange = (value: string) => {
  setSelectedStatusId(value); // Update the selected status
};

const handleSubmitStatusUpdate = () => {
  if (selectedStatus && selectedStatusId) {
    updateshipmentStatus(String(selectedStatus.ID), selectedStatusId, selectedShipment);
  }
};
const updateshipmentStatus = async (shipmentId: string, newStatusId: string, value: ShipmentInterface) => {
  const id = Number(newStatusId)
  console.log("shipmentStatus data: ", shipmentStatus[id-1]);
  
  const payload: ShipmentInterface = {
    ...value,
    ShipStatusID: id,
    ShipStatus: shipmentStatus[id-1],
  };
  console.log("payload status update: ", payload);
  
  try {
    const res = await UpdateStatusByShipmentId(shipmentId, payload); // Assuming UpdateShipmentStatus is defined in your API services
    
    // ตรวจสอบว่า res มีค่าหรือไม่
    if (res?.status === 200) {
      message.success("Shipment status updated successfully");
      // Reload shipment to reflect status change
      await getShipment();
      setIsEditModalVisible(false); // Close the modal after update
    } else {
      message.error("Failed to update shipment status");
      if (res && res.data) {
        message.error(res.data.error);
      } else {
        message.error("Unknown error occurred");
      }
    }
  } catch (e) {
    console.error("Error updating shipment status:", e);
    message.error("An error occurred while updating the order status");
  }
};
  
  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 500)
    getShipment();
    getShipmentStatus();
    getCustomerOrder();
  }, []);
  console.log("shipmentStatus:", shipmentStatus);
  //const name = shipments.Employee.E_FirstName
  console.log("shipments:", shipments);
  console.log("customers:", customers);
  
  return (
    <> { loading ? 
      <div className="loading-overlay">
        <img src={"../../../src/assets/loading.gif"} alt="Loading..." />
      </div> :
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-blue-600 mb-2">Shipment Management</h1>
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
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shipments.map((shipment) => (
            <ShipmentCard
                key={shipment.ID}
                number={shipment.Number}
                status={shipment.ShipStatus.ShipName}
                destination={`${shipment.Employee.E_FirstName} ${shipment.Employee.E_LastName}`}
                date={shipment.DeliveryDate}
                items={shipment.Quantity || 0} // แสดง 0 หากไม่มีข้อมูล
                onDelete={() => handleDeleteShipment(shipment.ID!)}
                onEditStatus={() => showEditStatus(shipment)}
            />
        ))}
          </div>
        </div>
      </div>
      }
        {/* modal edit status */}
      <Modal
      title={null}
      visible={isEditModalVisible}
      onCancel={() => setIsEditModalVisible(false)}
      footer={null}
    >
      {selectedStatus ? (
        <div className="space-y-2">
          <p className="text-lg font-semibold">
            แก้ไขสถานะ <span className="text-blue-600">"{selectedStatus.Number}"</span>
          </p>
    
          <div className="space-y-2">
            <StatusSelect
              status={shipmentStatus}
              shipment={selectedShipment || null}
              selectedStatusId={selectedStatusId}
              onSelectStatus={handleStatusChange} // Set selected status ID when a new status is selected
            />
          </div>
    
          <div className="flex justify-end space-x-4 mt-4">
            <button
              onClick={() => setIsEditModalVisible(false)}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSubmitStatusUpdate} // Submit status update
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              บันทึก
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500">No order selected.</p>
      )}
    </Modal>
    </>
  );
};

export default ShipmentList;
