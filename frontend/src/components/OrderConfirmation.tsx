import React, { useRef } from 'react';
import { Modal } from './Modal';
import { useNavigate } from "react-router-dom";
import { Home, Printer } from 'lucide-react';
import { ProductOrderInterface, CustomerInterface } from '../interfaces/InterfaceFull';
//import { formatDate } from '../utils/dateUtils';

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProducts: { [productId: number]: number };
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

    //const orderNumber = `WH${Date.now().toString().slice(-6)}`;
    //const currentDate = formatDate(new Date());

    const printContent = `...`; // the print content structure

    printWindow.document.open();
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const total = Object.entries(selectedProducts).reduce((sum, [productId, quantity]) => {
    const product = products.find(p => p.ID === Number(productId)); // Convert productId to number for comparison
    return sum + (product?.ProductPrice || 0) * quantity;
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
                <p className="font-medium text-gray-900">{customer?.FirstName}</p>
                <p className="text-gray-600">{customer?.Email}</p>
                <div className="mt-2 text-gray-600">
                  <p>{customer.Address}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-2">Order Items</h3>
              <div className="space-y-2">
                {Object.entries(selectedProducts).map(([productId, quantity]) => {
                  const product = products.find(p => p.ID === Number(productId));  // Convert productId to number
                  if (!product || quantity === 0) return null;
                  return (
                    <div key={productId} className="flex justify-between">
                      <span>{product.ProductName} (x{quantity})</span>
                      <span>฿{(product.ProductPrice * quantity).toFixed(2)}</span>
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
