import React, { useRef } from 'react';
import { Modal } from './Modal';
import { useNavigate } from "react-router-dom";
import { Home, Printer } from 'lucide-react';
import { ProductOrderInterface, CustomerInterface, OrderItemInterface } from '../../../interfaces/InterfaceFull';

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

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const printContent = `...`; // The print content structure

    printWindow.document.open();
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const total = selectedProducts.reduce((sum, item) => {
    const product = products.find(p => p.ID === item.ProductID);
    return sum + (product?.ProductPrice || 0) * item.Quantity;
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
        {/* Modal content */}
        <div ref={printRef}>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Customer Details</h3>
              <div className="space-y-1">
                <p className="font-medium text-gray-900">Name: {customer?.FirstName} {customer?.LastName}</p>
                <p className="text-gray-600">Email : {customer?.Email}</p>
                <div className="mt-2 text-gray-600">
                  <p>{customer.Address}</p>
                </div>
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
