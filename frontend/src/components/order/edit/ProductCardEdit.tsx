import React, { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import { message } from 'antd';
import { ProductOrderInterface } from '../../../interfaces/InterfaceFull';
import { GetAllTransaction } from '../../../services/https/index';

interface ProductCardProps {
  product: ProductOrderInterface;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

interface TransactionInterface {
  ID: number;
  Quantity: number;
  TransactionDate: string;
  ProductID: number;
  TransactionTypeID: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantity,
  onAdd,
  onRemove
}) => {
  const [messageApi] = message.useMessage();
  const [transactions, setTransactions] = useState<TransactionInterface[]>([]);

  const fetchTransactions = async () => {
    try {
      const response = await GetAllTransaction();
      setTransactions(response.data);
    } catch (error) {
      messageApi.error("Failed to fetch transactions");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Find the transaction for the specific product
  const productTransaction = transactions.find((trans) => trans.ProductID === product.ID);
  const availableQuantity = productTransaction ? productTransaction.Quantity : 0;

  return (
    <div className="flex items-center p-4 bg-white rounded-lg shadow-[5px_5px_5px_hsla(0,0%,0%,0.083)] border border-gray-100 hover:bg-slate-200 cursor-pointer transform transition-all duration-300">
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900 truncate">{product.ProductName}</h3>
          <span className="text-gray-900 font-medium">สินค้าเหลือ {availableQuantity || "Unknown"}</span>
        </div>
        <p className="text-sm text-gray-500">{product.Category.NameCategory}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-blue-600 font-medium">฿{product.ProductPrice.toFixed(2)}</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={onRemove}
              disabled={quantity === 1}
              className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center">{quantity}</span>
            <button
              onClick={onAdd}
              disabled={quantity >= availableQuantity}  // Compare with availableQuantity
              className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
