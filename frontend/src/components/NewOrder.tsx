// import { useState } from 'react';
// import { Package, ArrowLeft } from 'lucide-react';
// import { products, customers } from '../data/mockData';
// import { message } from "antd";
// import { ProductCard } from './ProductCard';
// import { CustomerSelect } from './CustomerSelect';
// import { OrderSummary } from './OrderSummary';
// import { OrderConfirmation } from './OrderConfirmation';
// import { Link } from 'react-router-dom';
// // import { Modal } from './Modal';

// interface Order {
//   customerId: string;
//   products: { productId: string; quantity: number }[];
//   total: number;
// }

// export function NewOrder() {
//   const [selectedCustomerId, setSelectedCustomerId] = useState('');
//   const [selectedProducts, setSelectedProducts] = useState<Record<string, number>>({});
//   const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
//   const [order, setOrder] = useState<Order | null>(null);

//   const handleAddProduct = (productId: string) => {
//     const product = products.find((p) => p.id === productId);
//     if (product) {
//       setSelectedProducts((prev) => {
//         const newQuantity = (prev[productId] || 0) + 1;
//         if (newQuantity > product.stockLevel) {
//           message.error(`Cannot add more than ${product.stockLevel} units of ${product.name}`);
//           return prev;
//         }
//         return { ...prev, [productId]: newQuantity };
//       });
//       //message.success(`Added ${product.name}`);
//     }
//   };

//   const handleRemoveProduct = (productId: string) => {
//     setSelectedProducts((prev) => {
//       const newQuantity = Math.max((prev[productId] || 0) - 1, 0);
//       if (newQuantity === 0) {
//         const { [productId]: _, ...rest } = prev;
//         return rest;
//       }
//       return { ...prev, [productId]: newQuantity };
//     });
//     const product = products.find((p) => p.id === productId);
//     if (product) message.info(`Removed ${product.name}`);
//   };

//   const handleCheckout = () => {
//     if (!selectedCustomerId) {
//       message.error('Please select a customer!');
//       return;
//     }
//     if (Object.keys(selectedProducts).length === 0) {
//       message.error('Please select at least one product!');
//       return;
//     }
//     handleConfirmOrder();
//   };

//   const handleConfirmOrder = () => {
//     const total = Object.entries(selectedProducts).reduce((sum, [productId, quantity]) => {
//       const product = products.find((p) => p.id === productId);
//       return sum + (product?.price || 0) * quantity;
//     }, 0);

//     const newOrder: Order = {
//       customerId: selectedCustomerId,
//       products: Object.entries(selectedProducts).map(([productId, quantity]) => ({
//         productId,
//         quantity,
//       })),
//       total,
//     };

//     setOrder(newOrder);
//     console.log(newOrder);
    
//     setIsConfirmationOpen(true);

//     message.success('Order create successfully!');
//   };

//   const handleReset = () => {
//     setSelectedCustomerId('');
//     setSelectedProducts({});
//   };

//   const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);

//   return (
//     <div className="min-h-screen bg-white text-primary-dark">
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* <div className="flex items-center gap-4 mb-8">
          
//         </div> */}
//         <div className="flex items-center gap-3 mb-8">
//           <Link 
//             to="/order"
//             className="p-2 hover:bg-gray rounded-lg transition-colors"
//           >
//             <ArrowLeft className="h-6 w-6" />
//           </Link>
//           <Package className="w-8 h-8 text-blue-600" />
//           <h1 className="text-2xl font-bold text-gray-900">Create Order Warehouse</h1>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Product List */}
//           <div className="lg:col-span-2 space-y-4">
//             <h2 className="text-lg font-medium text-gray-900 mb-4">Available Products</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
//               {products.map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   quantity={selectedProducts[product.id] || 0}
//                   onAdd={() => handleAddProduct(product.id)}
//                   onRemove={() => handleRemoveProduct(product.id)}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Order Panel */}
//           <div className="space-y-4">
//             <CustomerSelect
//               customers={customers}
//               selectedCustomerId={selectedCustomerId}
//               onSelectCustomer={setSelectedCustomerId}
//             />
//             <OrderSummary
//               selectedProducts={selectedProducts}
//               products={products}
//               onCheckout={handleCheckout}
//             />
//           </div>
//         </div>
//       </div>

//       <OrderConfirmation
//         isOpen={isConfirmationOpen}
//         onClose={() => setIsConfirmationOpen(false)}
//         selectedProducts={selectedProducts}
//         products={products}
//         customer={selectedCustomer}
//         //onConfirm={handleConfirmOrder}
//         onReset={handleReset}
//       />

//       {/* Display Order */}
//       {order && (
//         <div className="max-w-7xl mx-auto px-4 py-8">
//           <h2 className="text-lg font-medium text-gray-900 mb-4">Order Details</h2>
//           <div className="bg-gray-100 p-4 rounded-lg shadow">
//             <p><strong>Customer ID:</strong> {order.customerId}</p>
//             <p><strong>Total:</strong> ฿{order.total.toFixed(2)}</p>
//             <ul className="mt-4">
//               {order.products.map((item) => {
//                 const product = products.find((p) => p.id === item.productId);
//                 return (
//                   <li key={item.productId}>
//                     {product?.name} - x{item.quantity}
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
