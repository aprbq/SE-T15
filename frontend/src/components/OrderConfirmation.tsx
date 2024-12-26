import React, { useRef } from 'react';
import { Modal } from './Modal';
import { useNavigate } from "react-router-dom";
import { FileText, Home, Printer } from 'lucide-react';
import { Product, Customer } from '../interfaces/order';
import { formatDate } from '../utils/dateUtils';

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProducts: Record<string, number>;
  products: Product[];
  customer: Customer | undefined;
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

  const handlePrint = () => {
    // const content = printRef.current;
    // if (!content) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const orderNumber = `WH${Date.now().toString().slice(-6)}`;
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
              display: flex;
              justify-content: flex-end;
              margin-top: 1rem;
              padding-top: 1rem;
              border-top: 2px solid #e5e7eb;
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
                <p><strong>${customer?.name}</strong></p>
                <p>${customer?.email}</p>
                <p>${customer?.address?.street}</p>
                <p>${customer?.address?.city}, ${customer?.address?.state} ${customer?.address?.zipCode}</p>
                <p>${customer?.address?.country}</p>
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
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                ${Object.entries(selectedProducts)
                  .map(([productId, quantity]) => {
                    const product = products.find(p => p.id === productId);
                    if (!product || quantity === 0) return '';
                    return `
                      <tr>
                        <td>${product.name}</td>
                        <td>${quantity}</td>
                        <td>฿${product.price.toFixed(2)}</td>
                        <td>฿${(product.price * quantity).toFixed(2)}</td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>

            <div class="total-section">
              <div class="total-box">
                <div class="total-row final">
                  <span>Total Amount:</span>
                  <span>฿${Object.entries(selectedProducts).reduce((sum, [productId, quantity]) => {
                    const product = products.find(p => p.id === productId);
                    return sum + (product?.price || 0) * quantity;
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

  const total = Object.entries(selectedProducts).reduce((sum, [productId, quantity]) => {
    const product = products.find(p => p.id === productId);
    return sum + (product?.price || 0) * quantity;
  }, 0);

  const navigate = useNavigate();
  const handleHomeClick = () => {
    onReset();
    onClose();
    navigate("/order");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <FileText className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold">Order Confirmation</h2>
        </div>

        <div ref={printRef}>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Customer Details</h3>
              <div className="space-y-1">
                <p className="font-medium text-gray-900">{customer?.name}</p>
                <p className="text-gray-600">{customer?.email}</p>
                {customer?.address && (
                  <div className="mt-2 text-gray-600">
                    <p>{customer.address.street}</p>
                    <p>
                      {customer.address.city}, {customer.address.state} {customer.address.zipCode}
                    </p>
                    <p>{customer.address.country}</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-2">Order Items</h3>
              <div className="space-y-2">
                {Object.entries(selectedProducts).map(([productId, quantity]) => {
                  const product = products.find(p => p.id === productId);
                  if (!product || quantity === 0) return null;
                  
                  return (
                    <div key={productId} className="flex justify-between">
                      <span>{product.name} (x{quantity})</span>
                      <span>฿{(product.price * quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between font-medium">
                  <span>Total Amount</span>
                  <span>฿{total.toFixed(2)}</span>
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