import React, { useState, useMemo, useEffect } from "react";
import {
  Plus,
  FileText,
  Receipt,
  Send,
  Trash2,
  ChevronRight,
  ChevronLeft,
  Banknote,
} from "lucide-react";
import { message, Modal } from "antd";
import loadinggif from "../../../src/assets/loading.gif";
import {
  GetAllOrder,
  GetOrderStatus,
  DeleteOrderById,
  GetAllProductOrder,
  UpdateStatusByOrderId,
} from "../../services/https";
import { Link } from "react-router-dom";
import { StatusBadge } from "./StatusBadge";
import { StatusSelect } from "./edit/StatusSelect";
import { SearchBar } from "./SearchBar";
import {
  OrderInterface,
  FilterOptions,
  OrderStatusInterface,
  ProductOrderInterface,
} from "../../interfaces/InterfaceFull";

const { confirm } = Modal;

export const OrderList: React.FC = () => {
  const [filters, setFilters] = useState<FilterOptions>({
    status: "",
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1); // หน้าปัจจุบัน
  const itemsPerPage = 7; // จำนวนรายการต่อหน้า
  const [order, setOrder] = useState<OrderInterface[]>([]);
  const [products, setProducts] = useState<ProductOrderInterface[]>([]);
  const [orderStatus, setOrderStatus] = useState<OrderStatusInterface[]>([]);
  const [selectedStatusId, setSelectedStatusId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [messageApi] = message.useMessage();
  const [isReceiptModalVisible, setIsReceiptModalVisible] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<OrderInterface | null>(
    null
  );
  const [isOrderModalVisible, setIsOrderModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderInterface | null>(
    null
  );
  const [isEditStatusModalVisible, setIsEditStatusModalVisible] =
    useState(false);
  const [selectedStatus, setSelectedStatus] = useState<OrderInterface | null>(
    null
  );
  console.log("order", order);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const filteredOrders = useMemo(() => {
    return order.filter((order) => {
      const matchesSearch =
        order.Number.toLowerCase().includes(filters.search.toLowerCase()) ||
        order.OrderStatus?.OrderName.toLowerCase().includes(
          filters.search.toLowerCase()
        );
      const matchesStatus = filters.status
        ? order.OrderStatus?.OrderName.toLowerCase() ===
        filters.status.toLowerCase()
        : true;
      return matchesSearch && matchesStatus;
    });
  }, [filters, order]);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredOrders.slice(startIndex, endIndex);
  }, [filteredOrders, currentPage]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getProductOrder = async () => {
    let res = await GetAllProductOrder();
    if (res.status === 200) {
      setProducts(res.data);
    } else {
      setProducts([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const getOrder = async () => {
    let res = await GetAllOrder();
    if (res.status === 200) {
      // Map over the orders to rename `order_name` to `OrderName`
      const updatedOrders = res.data.map((order: any) => ({
        ...order,
        OrderStatus: {
          ...order.OrderStatus,
          OrderName: order.OrderStatus?.order_name || "Unknown", // Rename field
        },
      }));
      setOrder(updatedOrders);
    } else {
      setOrder([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const getOrderStatus = async () => {
    let res = await GetOrderStatus();
    if (res.status === 200) {
      // Map order_name to OrderName
      const updatedStatuses = res.data.map((status: any) => ({
        ...status,
        OrderName: status.order_name, // Map order_name to OrderName
      }));
      setOrderStatus(updatedStatuses);
    } else {
      setOrderStatus([]);
      messageApi.open({
        type: "error",
        content: "เกิดข้อผิดพลาดในการดึงสถานะออเดอร์",
      });
    }
  };

  const deleteOrderById = async (id: string) => {
    let res = await DeleteOrderById(id);
    if (res.status == 200) {
      message.success("Delete order successfully");
      await getOrder();
    } else {
      message.success("Delete order fail!");
    }
  };

  const showDeleteConfirm = (id: string, order: OrderInterface) => {
    confirm({
      title: (
        <span>
          คุณแน่ใจหรือว่าต้องการลบ{" "}
          <span className="text-blue-700">"{order.Number}"</span>
        </span>
      ),
      content: "การลบจะไม่สามารถยกเลิกได้",
      okText: "ยืนยัน",
      okType: "danger",
      cancelText: "ยกเลิก",
      onOk() {
        deleteOrderById(id); // Assuming deleteOrderById is defined elsewhere
      },
      onCancel() {
        console.log("ยกเลิกการลบ");
      },
    });
  };

  const showReceipt = (order: OrderInterface) => {
    setSelectedReceipt(order);
    setIsReceiptModalVisible(true);
  };

  const showStatus = (order: OrderInterface) => {
    setSelectedStatus(order);
    setIsEditStatusModalVisible(true);
  };

  const showOrderDetails = (order: OrderInterface) => {
    setSelectedOrder(order);
    setIsOrderModalVisible(true);
  };

  const getProductNameById = (productId: number) => {
    const product = products.find((p) => p.ID === productId);
    return product ? product.ProductName : "Unknown Product";
  };

  const handleSubmitStatusUpdate = () => {
    if (selectedStatus && selectedStatusId) {
      updateOrderStatus(
        String(selectedStatus.ID),
        selectedStatusId,
        selectedStatus
      );
    }
  };

  const updateOrderStatus = async (
    orderId: string,
    newStatusId: string,
    value: OrderInterface
  ) => {
    const id = Number(newStatusId);
    console.log("orderstatus data: ", orderStatus[id - 1]);

    const payload: OrderInterface = {
      ...value,
      OrderStatusID: id,
      OrderStatus: orderStatus[id - 1],
    };

    try {
      const res = await UpdateStatusByOrderId(orderId, payload); // Assuming UpdateOrderStatus is defined in your API services

      // ตรวจสอบว่า res มีค่าหรือไม่
      if (res && res.status === 200) {
        message.success("Order status updated successfully");
        // Reload orders to reflect status change
        await getOrder();
        setIsEditStatusModalVisible(false); // Close the modal after update
        setSelectedStatusId("");
        setSelectedStatus(null);
      } else {
        message.error("Failed to update order status");
        if (res && res.data) {
          message.error(res.data.error);
        } else {
          message.error("Unknown error occurred");
        }
      }
    } catch (e) {
      console.error("Error updating order status:", e);
      message.error("An error occurred while updating the order status");
    }
  };

  const handleStatusChange = (value: string) => {
    setSelectedStatusId(value); // Update the selected status
  };
  const renderOrderCard = (order: OrderInterface) => {
    return (
      <div
        key={order.ID}
        className="bg-white shadow-lg rounded-lg p-6 mb-6 border border-gray-300 hover:shadow-xl transition-shadow duration-300"
      >
        <div className="flex justify-between items-center mb-4">
          <Link to={`/order/edit/${order.ID}`} className="text-blue-600 hover:underline">
            <span className="font-bold text-lg">
              #{order.Number}
            </span>
          </Link>

          {order.OrderStatus.OrderName !== "completed" ? (
            <button
              onClick={() => showStatus(order)}
              className="cursor-pointer focus:outline-none"
            >
              <StatusBadge
                status={order.OrderStatus.OrderName || "Unknown"}
              />
            </button>
          ) : (
            <StatusBadge
              status={order.OrderStatus.OrderName || "Unknown"}
            />
          )}
        </div>

        <div className="text-gray-700 mb-4">
          <div className="flex items-center space-x-2 text-sm">
            <Banknote className="h-4 w-4 text-gray-500" /> {" : "}
            <span>฿{order.Price.toFixed(2)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Send className="h-4 w-4 " />{" : "}
            {order.Customer.FirstName} {order.Customer.LastName}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex space-x-4">
            <button
              onClick={() => showOrderDetails(order)}
              className="text-blue-500 hover:text-blue-700 transition duration-200"
              title="View Details"
            >
              <FileText className="h-6 w-6" />
            </button>
            <button
              onClick={() => showReceipt(order)}
              className="text-green-500 hover:text-green-700 transition duration-200"
              title="View Receipt"
            >
              <Receipt className="h-6 w-6" />
            </button>
            <button
              onClick={() => showDeleteConfirm(order.ID?.toString() || "", order)}
              className="text-red-500 hover:text-red-700 transition duration-200"
              title="Delete Order"
            >
              <Trash2 className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    );
  };


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
    getOrder();
    getOrderStatus();
    getProductOrder();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []); // เพิ่ม `filters` และ `order`

  return (
    <>
      {" "}
      {loading ? (
        <div className="loading-overlay">
          <img src={loadinggif} alt="Loading..." />
        </div>
      ) : (
        <div className="min-h-screen bg-white text-primary-dark">
          {/* Main Content */}
          <div className="ml-16 p-8">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-blue-600 bg-clip-text">
                    Order Management
                  </h1>
                </div>
                <Link
                  to="/order/neworder"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg transition-colors hover:bg-blue-700"
                >
                  <Plus className="h-5 w-5" />
                  {!isMobile && "New Order"}
                </Link>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <SearchBar
                  value={filters.search}
                  onChange={(value) =>
                    setFilters((prev) => ({ ...prev, search: value }))
                  }
                /> {!isMobile && (
                  <select
                    value={filters.status}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, status: e.target.value }))
                    }
                    className="bg-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                  >
                    <option value="">All Status</option>
                    {orderStatus.map((item) => (
                      <option value={item.OrderName} key={item.ID}>
                        {item.OrderName}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              {/* Mobile or Desktop Rendering */}
              {isMobile ? (
                <div>
                  {paginatedOrders.map((order) => renderOrderCard(order,))}
                </div>
              ) : (

                <div className="bg-white/5 border border-gray-700 rounded-2xl backdrop-blur-sm overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700 bg-gray">
                        <th className="text-left p-4 text-gray-400 font-medium">
                          #
                        </th>
                        <th className="text-left p-4 text-gray-400 font-medium">
                          Order Number
                        </th>
                        <th className="text-left p-4 text-gray-400 font-medium">
                          Price (Bath)
                        </th>
                        <th className="text-left p-4 text-gray-400 font-medium">
                          Status
                        </th>
                        <th className="text-left p-4 text-gray-400 font-medium">
                          Created By
                        </th>
                        <th className="text-left p-4 text-gray-400 font-medium">
                          Details
                        </th>
                        <th className="text-left p-4 text-gray-400 font-medium">
                          Receipt
                        </th>
                        <th className="text-left p-4 text-gray-400 font-medium">
                          Delete
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedOrders.map((order, index) => (
                        <tr
                          key={order.ID}
                          className="border-b border-gray-700/50 hover:bg-zinc-300 transition-colors"
                        >
                          {/* Order ID */}
                          <td className="p-4 font-mono text-sm">
                            #{(currentPage - 1) * itemsPerPage + index + 1}
                          </td>

                          {/* Order Number */}
                          <td className="p-4">
                            {order.OrderStatus.OrderName !== "completed" ? (
                              <Link
                                to={`/order/edit/${order.ID}`}
                                className="font-medium text-blue-700 hover:text-blue-400"
                              >
                                #{order.Number}
                              </Link>
                            ) : (
                              <span className="font-medium text-blue-700">#{order.Number}</span>
                            )}
                            <div className="text-sm text-gray-400 flex items-center space-x-2">
                              <Send className="h-4 w-4 text-red-500" />
                              <span>
                                {order.Customer.FirstName}{" "}
                                {order.Customer.LastName}
                              </span>
                            </div>
                          </td>

                          {/* Price */}
                          <td className="p-4">
                            <span className="font-semibold">
                              ฿{order.Price.toFixed(2)}
                            </span>
                          </td>

                          {/* Status */}
                          <td className="p-4">
                            {order.OrderStatus.OrderName !== "completed" ? (
                              <button onClick={() => showStatus(order)}>
                                <StatusBadge
                                  status={
                                    order.OrderStatus.OrderName || "Unknown"
                                  }
                                />
                              </button>
                            ) : (
                              <StatusBadge
                                status={order.OrderStatus.OrderName || "Unknown"}
                              />
                            )}
                          </td>

                          {/* Created By */}
                          <td className="p-4">
                            {order.Employee.E_FirstName}{" "}
                            {order.Employee.E_LastName}
                          </td>

                          {/* Details */}
                          <td className="p-4">
                            <button
                              onClick={() => showOrderDetails(order)}
                              className="flex items-center text-blue-500 hover:text-blue-700 transform transition-all duration-200 hover:scale-110"
                            >
                              <FileText />
                            </button>
                          </td>

                          {/* Receipt */}
                          <td className="p-4">
                            <button
                              onClick={() => showReceipt(order)}
                              className="flex items-center text-blue-500 hover:text-blue-700 transform transition-all duration-200 hover:scale-110"
                            >
                              <Receipt />
                            </button>
                          </td>

                          <td className="p-4">
                            <button
                              onClick={() =>
                                showDeleteConfirm(
                                  order.ID?.toString() || "",
                                  order
                                )
                              }
                              className="flex items-center text-red-500 hover:text-red-700 transform transition-all duration-200 hover:scale-110"
                            >
                              <Trash2 />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="flex justify-center mt-4 space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-1 rounded-lg ${currentPage === 1
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-400 hover:bg-blue-600"
                    }`}
                >
                  <ChevronLeft />
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`px-3 py-1 rounded-lg ${currentPage === i + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 rounded-lg ${currentPage === totalPages
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-400 hover:bg-blue-600"
                    }`}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* modal receipt */}
      <Modal
        title={null}
        visible={isReceiptModalVisible}
        onCancel={() => setIsReceiptModalVisible(false)}
        footer={null}
      >
        {selectedReceipt ? (
          <div
            style={{
              fontFamily: "monospace",
              whiteSpace: "pre-wrap",
              textAlign: "left",
              lineHeight: 1.5,
              padding: "10px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <p>WAREHOUSE, F-11 สาขา มทส. ประตู4 (1756)</p>
              <p>TAX#{selectedReceipt.Number} (VAT Included)</p>
              <p>Vat 01532 POS#: 8822124</p>
            </div>
            <p>----------------------------------------------------------</p>
            <p style={{ textAlign: "center" }}>
              ใบเสร็จรับเงิน/ใบกำกับภาษีอย่างย่อ
            </p>
            <div>
              {/* <p>รายการสินค้า:</p> */}
              {selectedReceipt.OrderItem.map((item, index) => (
                <div
                  key={index}
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span>
                    {item.Quantity} {getProductNameById(item.ProductID)}
                  </span>
                  <span>{item.Price.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <hr />
            <p style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>Total:</strong> {selectedReceipt.Price.toFixed(2)}
            </p>
            <p>
              <strong>ข้อมูลลูกค้า คุณ</strong>{" "}
              {selectedReceipt.Customer.FirstName}{" "}
              {selectedReceipt.Customer.LastName}
            </p>
            <hr />
            <p style={{ textAlign: "center" }}>
              ** ศูนย์ลูกค้าสัมพันธ์ โทร. 0-2999-9999 **
            </p>
          </div>
        ) : (
          <p>No receipt selected.</p>
        )}
      </Modal>
      {/* modal detail order */}
      <Modal
        title={null}
        visible={isOrderModalVisible}
        onCancel={() => setIsOrderModalVisible(false)}
        footer={null}
      >
        {selectedOrder ? (
          <div className="space-y-2">
            <p className="text-lg font-semibold">
              Detail Order{" "}
              <span className="text-blue-600">{selectedOrder.Number}</span>
            </p>

            {/* Order Items */}
            <div className="space-y-2">
              {selectedOrder.OrderItem.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    {item.Quantity}x {getProductNameById(item.ProductID)}
                  </span>
                  <span className="text-sm font-medium text-gray-800">
                    ฿{item.Price.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="my-4" />

            {/* Total Price */}
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-800">Total Price:</span>
              <span className="text-lg font-bold text-blue-600">
                ฿{selectedOrder.Price.toFixed(2)}
              </span>
            </div>

            <hr className="my-4" />

            {/* Customer Details */}
            <div className="space-y-2">
              <div className="flex justify-start mb-2">
                <p className="font-medium text-gray-700 w-18 mr-4">Customer:</p>{" "}
                {/* เพิ่ม mr-4 เพื่อเพิ่มระยะห่างขวาของ "Customer:" */}
                <p className="text-gray-900">
                  {selectedOrder.Customer.FirstName}{" "}
                  {selectedOrder.Customer.LastName}
                </p>
              </div>
              <div className="flex justify-start mb-2">
                <p className="text-gray-700 w-18 mr-4">Email:</p>
                <p className="text-gray-900">{selectedOrder.Customer.Email}</p>
              </div>
              <div className="flex justify-start mb-2">
                <p className="text-gray-700 w-18 mr-4">Address:</p>
                <p className="text-gray-900">
                  {selectedOrder.Customer.Address}
                </p>
              </div>
              <div className="flex justify-start mb-2">
                <p className="text-gray-700 w-18 mr-4">Tel:</p>
                <p className="text-gray-900">{selectedOrder.Customer.Number}</p>
              </div>
            </div>

            <hr className="my-4" />

            {/* Employee Create */}
            <div className="flex justify-start">
              <p className="font-medium text-gray-700 w-18 mr-4">
                Employee Create:
              </p>
              <p className="text-gray-900">
                {selectedOrder.Employee.E_FirstName}{" "}
                {selectedOrder.Employee.E_LastName}
              </p>
            </div>

            {/* Order Status */}
            <div className="flex justify-start">
              <p className="font-medium text-gray-700 w-18 mr-4">Status:</p>
              <p className="text-gray-900">
                {selectedOrder.OrderStatus.OrderName}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">
            No order details available.
          </p>
        )}
      </Modal>
      {/* modal edit status */}
      <Modal
        title={null}
        visible={isEditStatusModalVisible}
        onCancel={() => setIsEditStatusModalVisible(false)}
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
                status={orderStatus}
                order={selectedOrder || null}
                selectedStatusId={selectedStatusId}
                onSelectStatus={handleStatusChange} // Set selected status ID when a new status is selected
              />
            </div>

            <div className="flex justify-end space-x-4 mt-4">
              <button
                onClick={() => setIsEditStatusModalVisible(false)}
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
    </>
  );
};
