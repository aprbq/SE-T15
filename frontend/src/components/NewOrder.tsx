import { useState, useEffect } from 'react';
import { Package, ArrowLeft } from 'lucide-react';
import { message } from 'antd';
import { ProductCard } from './ProductCard';
import { CustomerSelect } from './CustomerSelect';
import { OrderSummary } from './OrderSummary';
import { OrderConfirmation } from './OrderConfirmation';
import { Link } from 'react-router-dom';
import { ProductOrderInterface, CustomerInterface } from '../interfaces/InterfaceFull';
import { GetAllProductOrder, GetAllCustomerOrder } from "../services/https";

export function NewOrder() {
  const [products, setProducts] = useState<ProductOrderInterface[]>([]);
  const [customers, setCustomers] = useState<CustomerInterface[]>([]); 
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");  // Change to string
  const [selectedProducts, setSelectedProducts] = useState<{ [productId: number]: number }>({});
  const [messageApi] = message.useMessage();
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);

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

  useEffect(() => {
    getProductOrder();
    getCustomerOrder();
  }, []);
  console.log("product select: ", selectedProducts);
  
  const handleAddProduct = (productId: number) => {
    setSelectedProducts((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const handleRemoveProduct = (productId: number) => {
    setSelectedProducts((prev) => {
      const newQuantity = (prev[productId] || 0) - 1;
      if (newQuantity <= 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: newQuantity };
    });
  };

  const handleCheckout = () => {
    if (!selectedCustomerId) {
      message.error('Please select a customer!');
      return;
    }
    if (Object.keys(selectedProducts).length === 0) {
      message.error('Please select at least one product!');
      return;
    }
  };

  return (
    <div className="min-h-screen bg-white text-primary-dark">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/order" className="p-2 hover:bg-gray rounded-lg transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <Package className="w-8 h-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Create Order Warehouse</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Available Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.ID}
                  product={product}
                  quantity={selectedProducts[product.ID] || 0}
                  onAdd={() => handleAddProduct(product.ID)}
                  onRemove={() => handleRemoveProduct(product.ID)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <CustomerSelect
              customers={customers}
              selectedCustomerId={selectedCustomerId}
              onSelectCustomer={(id: string) => setSelectedCustomerId(id)}  // Expect string ID
            />
            <OrderSummary
              selectedProducts={selectedProducts}
              products={products}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      <OrderConfirmation
  isOpen={isConfirmationOpen}
  onClose={() => setIsConfirmationOpen(false)}
  selectedProducts={selectedProducts}
  products={products}
  customer={customers.find(c => c.ID.toString() === selectedCustomerId) || { ID: 0 }} // Default customer with ID 0
  onReset={() => {
    setSelectedCustomerId("");
    setSelectedProducts({});
  }}
/>

    </div>
  );
}

