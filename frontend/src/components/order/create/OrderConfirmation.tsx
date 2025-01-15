import React, { useEffect, useRef, useState } from 'react';
import { Modal } from './Modal';
import { message } from 'antd';
import { useNavigate } from "react-router-dom";
import { formatDate } from '../../../utils/dateUtils';
import { Home, Printer } from 'lucide-react';
import { ProductOrderInterface, CustomerInterface, OrderItemInterface, OrderInterface } from '../../../interfaces/InterfaceFull';
import { GetAllOrder } from "../../../services/https/index";

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProducts: OrderItemInterface[]; // Changed to array
  products: ProductOrderInterface[];
  customer: CustomerInterface;
  onReset: () => void;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  isOpen,
  onClose,
  selectedProducts,
  products,
  customer,
  onReset
}) => {
  const printRef = useRef<HTMLDivElement>(null);
  
  const [order, setOrder] = useState<OrderInterface[]>([]); 
  const lenght = order.length
  const [loading, setLoading] = useState(true);
  const country = "Thailand";
  const [messageApi] = message.useMessage();

  const handlePrint = () => {
    if (loading) {
      alert('กำลังโหลดข้อมูล กรุณารอสักครู่');
      return;
    }

    if (!order || order.length === 0) {
      alert('ไม่มีข้อมูลสำหรับการพิมพ์');
      return;
    }


    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Pop-up ถูกบล็อกโดยเบราว์เซอร์ กรุณาอนุญาต pop-ups');
      return;
    }
  
    const selectedOrder = order[lenght-1];
    if (!selectedOrder || !selectedOrder.Number) return;

  const orderNumber = selectedOrder.Number; // Access the order number from the selected order

  const currentDate = formatDate(new Date());

  const printContent = `
    <html>
      <head>
        <title>Order Confirmation #${orderNumber}</title>
        <style>
          @page {
            size: A4;
            margin: 2cm;
          }
          body {
            font-family: system-ui, -apple-system, sans-serif;
            line-height: 1.5;
            color: #1f2937;
            margin: 0;
            padding: 0;
          }
          .container {
            max-width: 800px;
            margin: 0 auto;
          }
          .header {
            text-align: center;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #e5e7eb;
          }
          .header h1 {
            color: #1f2937;
            font-size: 24px;
            margin: 0 0 0.5rem 0;
          }
          .header p {
            color: #6b7280;
            margin: 0;
          }
          .info-section {
            display: flex;
            justify-content: space-between;
            margin-bottom: 2rem;
          }
          .info-box {
            background: #f9fafb;
            padding: 1rem;
            border-radius: 0.5rem;
            width: 45%;
          }
          .info-box h2 {
            font-size: 16px;
            color: #374151;
            margin: 0 0 0.5rem 0;
          }
          .info-box p {
            margin: 0;
            font-size: 14px;
            color: #4b5563;
          }
          .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 2rem;
          }
          .items-table th {
            background: #f3f4f6;
            padding: 0.75rem;
            text-align: left;
            font-size: 14px;
            color: #374151;
          }
          .items-table td {
            padding: 0.75rem;
            border-bottom: 1px solid #e5e7eb;
            font-size: 14px;
          }
          .items-table tr:last-child td {
            border-bottom: none;
          }
          .total-section {
            justify-content: flex-start; /* จัดตำแหน่งไปทางซ้าย */
          }
          .total-box {
            width: 200px;
          }
          .total-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 0.5rem;
          }
          .total-row.final {
            justify-content: space-center; /* ยังคงระยะห่างระหว่างข้อความและตัวเลข */
            font-weight: bold;
            font-size: 16px;
            color: #1f2937;
          }
          .footer {
            margin-top: 3rem;
            text-align: center;
            color: #6b7280;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Order Confirmation</h1>
            <p>Order #${orderNumber}</p>
            <p>${currentDate}</p>
          </div>

          <div class="info-section">
            <div class="info-box">
              <h2>Customer Information</h2>
              <p><strong>${customer?.FirstName} ${customer?.LastName}</strong></p>
              <p>${customer?.Email}</p>
              <p>${customer?.Address}</p>
              <p>${customer?.Number}</p>
              <p>${country}</p>
            </div>
            <div class="info-box">
              <h2>Order Details</h2>
              <p><strong>Order Date:</strong> ${currentDate}</p>
              <p><strong>Order Number:</strong> ${orderNumber}</p>
              <p><strong>Payment Status:</strong> Pending</p>
            </div>
          </div>

          <table class="items-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${selectedProducts.map(item => {
                const product = products.find(p => p.ID === item.ProductID);
                if (!product || item.Quantity === 0) return '';
                return `
                  <tr>
                    <td>${product.ProductName}</td>
                    <td>${item.Quantity}</td>
                    <td>${product.ProductPrice.toFixed(2)}</td>
                    <td>${(product.ProductPrice * item.Quantity).toFixed(2)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <div class="total-section">
            <div class="total-box">
              <div class="total-row final">
                <span>Total Amount:</span>
                <span>฿${selectedProducts.reduce((sum, item) => {
                  const product = products.find(p => p.ID === item.ProductID);
                  return sum + (product?.ProductPrice || 0) * item.Quantity;
                }, 0).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for your order!</p>
            <p>If you have any questions, please contact our support team.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(printContent);
  printWindow.document.close();
  printWindow.print();
};

  
  const total = selectedProducts.reduce((sum, item) => {
    const product = products.find(p => p.ID === item.ProductID);
    return sum + (product?.ProductPrice || 0) * item.Quantity;
  }, 0);

  const getOrder = async () => {
    setLoading(true); // ตั้ง loading เป็น true ก่อนเริ่มโหลดข้อมูล
  
    try {
      const res = await GetAllOrder(); // เรียก API
  
      if (res.status === 200) {
        // Map ข้อมูลและเปลี่ยนชื่อฟิลด์
        const updatedOrders = res.data.map((order: any) => ({
          ...order,
          OrderStatus: {
            ...order.OrderStatus,
            OrderName: order.OrderStatus?.order_name || 'Unknown', // เปลี่ยนชื่อฟิลด์
          },
        }));
        setOrder(updatedOrders); // อัปเดต state ของ orders
      } else {
        setOrder([]); // ถ้าสถานะไม่ใช่ 200 ให้ตั้งค่า orders เป็นว่าง
        messageApi.open({
          type: "error",
          content: res.data.error || "เกิดข้อผิดพลาดในการดึงข้อมูล",
        });
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setOrder([]); // ตั้ง orders เป็นว่างในกรณีที่เกิดข้อผิดพลาด
      messageApi.open({
        type: "error",
        content: "ไม่สามารถดึงข้อมูลได้ กรุณาลองใหม่อีกครั้ง",
      });
    } finally {
      setLoading(false); // ปิด loading ในทุกกรณี
    }
  };
  

  const navigate = useNavigate();
  const handleHomeClick = () => {
    onReset();  // Reset selected products and customer data
    onClose();  // Close the modal
    navigate("/order");
};


  useEffect(() => {
    getOrder();
  }, []);
  console.log("orderlatest detail: ",order);
  
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        {/* Modal content */}
        <div ref={printRef}>
          <div className="space-y-2">
          <h3 className="font-medium mb-2 text-xl text-blue-600">Order Details</h3>
            <div className="bg-gray-50 px-4 rounded-lg">
              <h3 className="font-medium mb-2">Customer Details</h3>
              <div className="space-y-1">
                <p className="font-medium text-gray-900 mt-2">Name: {customer.FirstName} {customer.LastName}</p>
                <p className="text-gray-600 mt-2">Email : {customer.Email}</p>
                <p className="mt-2 text-gray-600">Address: {customer.Address}</p>
                <p className="mt-2 text-gray-600">Phone: {customer.Number}</p>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-2">Order Items</h3>
              <div className="space-y-2">
                {selectedProducts.map((item) => {
                  const product = products.find(p => p.ID === item.ProductID);
                  if (!product || item.Quantity === 0) return null;
                  return (
                    <div key={item.ProductID} className="flex justify-between">
                      <span>{product.ProductName} (x{item.Quantity})</span>
                      <span>฿{(product.ProductPrice * item.Quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between font-medium text-lg ">
                  <span>Total Amount</span>
                  <span className='text-blue-600'>฿{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleHomeClick}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Printer className="w-4 h-4" />
            Print Order
          </button>
        </div>
      </div>
    </Modal>
  );
};
