import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { Product } from '../interfaces/order';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantity,
  onAdd,
  onRemove
}) => {
  return (
    <div className="flex items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900 truncate">{product.name}</h3>
          <span className="text-gray-900 font-medium">สินค้าเหลือ {product.stockLevel}</span>
        </div>
        <p className="text-sm text-gray-500">{product.category}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-blue-600 font-medium">฿{product.price.toFixed(2)}</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={onRemove}
              disabled={quantity === 0}
              className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center">{quantity}</span>
            <button
              onClick={onAdd}
              disabled={quantity >= product.stockLevel}
              className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

  );
}