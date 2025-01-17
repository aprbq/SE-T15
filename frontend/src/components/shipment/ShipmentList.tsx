import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus } from "lucide-react";
import { ShipmentCard } from "../shipment/ShipmentCard";
import { ShipmentStats } from "../shipment/ShipmentStats";
import { StatusSelect } from "./StatusSelect"; // Import the StatusSelect component
import {
  ShipmentInterface,
  ShipmentStatus,
  CustomerInterface,
} from "../../interfaces/InterfaceFull";
import {
  GetAllShipment,
  GetShipmentStatus,
  GetAllCustomerOrder,
  UpdateStatusByShipmentId,
  DeleteShipmentById,
} from "../../services/https";
import { message, Modal } from "antd";

const ShipmentList = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [customers, setCustomers] = useState<CustomerInterface[]>([]);
  const [shipmentStatus, setShipmentStatus] = useState<ShipmentStatus[]>([]);
  const [messageApi] = message.useMessage();
  const [loading, setLoading] = useState(false);
  const [filteredShipments, setFilteredShipments] = useState<
    ShipmentInterface[]
  >([]);
  const [shipments, setShipments] = useState<ShipmentInterface[]>([]);
  const [selectedStatusId, setSelectedStatusId] = useState<string>("");
  const [selectedStatus, setSelectedStatus] =
    useState<ShipmentInterface | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedShipment, setSelectedShipment] =
    useState<ShipmentInterface | null>(null);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const { confirm } = Modal;

  const showEditStatus = (shipment: ShipmentInterface) => {
    setSelectedStatus(shipment);
    setIsEditModalVisible(true);
  };

  const getCustomerById = (
    customerId: number,
    customers: CustomerInterface[]
  ) => {
    const customer = customers.find((customer) => customer.ID === customerId);
    return customer; // คืนค่าลูกค้าหรือ null ถ้าไม่พบ
  };

  const showShipmentDetails = (shipment: ShipmentInterface) => {
    setSelectedShipment(shipment);
    setIsDetailModalVisible(true);
  };

  const deleteShipmentById = async (id: string) => {
    let res = await DeleteShipmentById(id);
    if (res.status == 200) {
      message.success("Delete shipment successfully");
      await getShipment();
    } else {
      message.success("Delete shipment fail!");
    }
  };

  const showDeleteConfirm = (id: string, shipment: ShipmentInterface) => {
    confirm({
      title: (
        <span>
          คุณแน่ใจหรือว่าต้องการลบ{" "}
          <span className="text-blue-700">"{shipment.Number}"</span>
        </span>
      ),
      content: "การลบจะไม่สามารถยกเลิกได้",
      okText: "ยืนยัน",
      okType: "danger",
      cancelText: "ยกเลิก",
      onOk() {
        deleteShipmentById(id); // Assuming deleteOrderById is defined elsewhere
      },
      onCancel() {
        console.log("ยกเลิกการลบ");
      },
    });
  };

  const getShipment = async () => {
    try {
      const res = await GetAllShipment();
      if (res.status === 200) {
        // Map over the shipments to transform the data
        const updatedShipments = res.data.map(
          (shipment: ShipmentInterface) => ({
            ...shipment,
            ShipStatus: {
              ...shipment.ShipStatus,
              ShipName: shipment.ShipStatus.ShipName, // Map ship_name to ShipName
            },
          })
        );
        setShipments(updatedShipments);
        setFilteredShipments(updatedShipments); // แสดงข้อมูลทั้งหมดตั้งแต่แรก
      } else {
        setShipments([]);
        setFilteredShipments([]); // กำหนดค่าเริ่มต้นให้ filteredShipments
        messageApi.open({
          type: "error",
          content:
            res.data.error || "An error occurred while fetching shipments.",
        });
      }
    } catch (error) {
      setShipments([]);
      setFilteredShipments([]); // กำหนดค่าเริ่มต้นให้ filteredShipments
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
      // ตรวจสอบให้มั่นใจว่า selectedShipment ไม่ใช่ null ก่อน
      updateshipmentStatus(
        String(selectedStatus.ID),
        selectedStatusId,
        selectedStatus
      );
    } else {
      message.error("Please select a shipment first.");
    }
  };
  console.log("selectedShipment: ", selectedStatus);

  const updateshipmentStatus = async (
    shipmentId: string,
    newStatusId: string,
    value: ShipmentInterface
  ) => {
    const id = Number(newStatusId);
    console.log("shipmentStatus data: ", shipmentStatus[id - 1]);

    const payload: ShipmentInterface = {
      ...value,
      ShipStatusID: id,
      ShipStatus: shipmentStatus[id - 1],
    };

    console.log("payload status update: ", payload);

    try {
      const res = await UpdateStatusByShipmentId(shipmentId, payload); // Assuming UpdateShipmentStatus is defined in your API services

      // ตรวจสอบว่า res มีค่าหรือไม่
      if (res?.status === 200) {
        message.success("Shipment status updated successfully");
        // Reload shipment to reflect status change
        await getShipment();
        setIsEditModalVisible(false);
        setSelectedStatus(null);
        setSelectedStatusId("");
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

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    if (query) {
      // Filter shipments by ShipNumber
      const filtered = shipments.filter((shipment) =>
        shipment.Number.toLowerCase().includes(query)
      );
      setFilteredShipments(filtered);
    } else {
      // Reset to all shipments if search query is empty
      setFilteredShipments(shipments); // คืนค่าเดิมทั้งหมดเมื่อไม่มีการค้นหา
    }
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
    getShipment();
    getShipmentStatus();
    getCustomerOrder();
  }, []);
  console.log("shipmentStatus:", shipmentStatus);
  //const name = shipments.Employee.E_FirstName
  console.log("shipments:", shipments);
  console.log("customers:", customers);

  return (
    <>
      {" "}
      {loading ? (
        <div className="loading-overlay">
          <img src={"../../../src/assets/loading.gif"} alt="Loading..." />
        </div>
      ) : (
        <div className="min-h-screen bg-white">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-blue-600 mb-2">
                  Shipment Management
                </h1>
              </div>
              <button
                onClick={() => navigate("/shipment/newshipment")}
                className="mt-4 md:mt-0 flex items-center space-x-2 bg-blue-700 hover:text-zinc-300 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Plus className="w-5 h-5" />
                <span>New Shipment</span>
              </button>
            </div>

            <ShipmentStats shipments={shipments} />

            <div className="mt-12 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search shipments..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-black rounded-lg text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShipments.map((shipment) => (
                <ShipmentCard
                  key={shipment.ID}
                  number={shipment.Number}
                  status={shipment.ShipStatus.ShipName}
                  destination={`${shipment.Employee.E_FirstName} ${shipment.Employee.E_LastName}`}
                  date={shipment.DeliveryDate}
                  items={shipment.Quantity} // แสดง 0 หากไม่มีข้อมูล
                  onDelete={() =>
                    showDeleteConfirm(String(shipment.ID), shipment)
                  }
                  onEditStatus={() => showEditStatus(shipment)}
                  onDetails={() => showShipmentDetails(shipment)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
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
              แก้ไขสถานะ{" "}
              <span className="text-blue-600">"{selectedStatus.Number}"</span>
            </p>

            <div className="space-y-2">
              <StatusSelect
                status={shipmentStatus}
                shipment={selectedShipment}
                selectedStatusId={selectedStatusId}
                onSelectStatus={handleStatusChange} // Set selected status ID when a new status is selected
              />
            </div>

            <div className="flex justify-end space-x-4 mt-4">
              <button
                onClick={() => setIsEditModalVisible(false)}
                className="px-4 py-2 bg-zinc-100 text-black rounded-lg"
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
      <Modal
        title={null}
        visible={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={null}
        className="rounded-lg"
      >
        {selectedShipment ? (
          <div className="space-y-6 p-6 bg-white rounded-lg">
            <p className="text-2xl font-semibold text-zinc-600">
              Detail Shipment{" "}
              <span className="text-blue-600">"{selectedShipment.Number}"</span>
            </p>

            {/* Shipment Items with Customer Info */}
            <div className="space-y-4">
              <p className="text-xl font-medium text-blue-600">
                Shipment Items:
              </p>
              {selectedShipment.Order?.map((item, index) => {
                const customer = getCustomerById(item.CustomerID, customers); // ดึงข้อมูลลูกค้าจาก CustomerID
                return (
                  <div
                    key={index}
                    className="p-4 border-b border-gray-300 bg-blue-50 rounded-lg bg-gray-50 hover:bg-gray-100"
                  >
                    <div className="flex justify-between items-center text-gray-700">
                      <span>{item.Number}</span>
                      <span className="font-medium text-blue-600 text-lg">
                        ฿{item.Price.toFixed(2)}
                      </span>
                    </div>

                    {/* Customer Information for each Order */}
                    {customer && (
                      <div className="mt-3 space-y-2 pl-4">
                        <div className="flex justify-between text-sm text-gray-600">
                          <span className="font-semibold">Customer Name:</span>
                          <span className="text-gray-800">
                            {customer.FirstName} {customer.LastName}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                          <span className="font-semibold">Email:</span>
                          <span className="text-gray-800">
                            {customer.Email}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                          <span className="font-semibold">Phone:</span>
                          <span className="text-gray-800">
                            {customer.Number}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Employee Create */}
            <div className="flex justify-start space-x-4">
              <p className="font-medium text-gray-700">Employee Create:</p>
              <span className="text-gray-800">
                {selectedShipment.Employee.E_FirstName}{" "}
                {selectedShipment.Employee.E_LastName}
              </span>
            </div>

            {/* Shipment Status */}
            <div className="flex justify-start space-x-4">
              <p className="font-medium text-gray-700">Shipment Status:</p>
              <span className="text-gray-800 font-semibold">
                {selectedShipment.ShipStatus.ShipName}
              </span>
            </div>

            <hr className="my-6 border-t-2 border-gray-300" />
          </div>
        ) : (
          <p className="text-center text-gray-500">
            No order details available.
          </p>
        )}
      </Modal>
    </>
  );
};

export default ShipmentList;
