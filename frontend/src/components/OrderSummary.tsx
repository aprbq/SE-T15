import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../interfaces/order';

interface OrderSummaryProps {
  selectedProducts: Record<string, number>;
  products: Product[];
  onCheckout: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  selectedProducts,
  products,
  onCheckout
}) => {
  const total = Object.entries(selectedProducts).reduce((sum, [productId, quantity]) => {
    const product = products.find(p => p.id === productId);
    return sum + (product?.price || 0) * quantity;
  }, 0);

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <ShoppingCart className="w-5 h-5 text-blue-600" />
        <h2 className="font-medium">Order Summary</h2>
      </div>
      
      <div className="space-y-2">
        {Object.entries(selectedProducts).map(([productId, quantity]) => {
          const product = products.find(p => p.id === productId);
          if (!product || quantity === 0) return null;
          
          return (
            <div key={productId} className="flex justify-between text-sm">
              <span>{product.name} (x{quantity})</span>
              <span>฿{(product.price * quantity).toFixed(2)}</span>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between font-medium">
          <span>Total</span>
          <span>฿{total.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={onCheckout}
        className="w-full mt-4 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Complete Order
      </button>
    </div>
  );
}