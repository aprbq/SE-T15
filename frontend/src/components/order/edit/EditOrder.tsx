import { useState, useEffect } from "react";
import { Package, ArrowLeft } from "lucide-react";
import { message } from "antd";
import { ProductCard } from "../create/ProductCard";
import { CustomerSelect } from "../create/CustomerSelect";
import { OrderSummary } from "../create/OrderSummary";
import { OrderConfirmation } from "../create/OrderConfirmation";
import { Link, useParams } from "react-router-dom"; // ใช้ useParams เพื่อรับ order_id
import {
  ProductOrderInterface,
  CustomerInterface,
  OrderItemInterface,
  OrderSaveInterface,
  OrderInterface,
} from "../../../interfaces/InterfaceFull";
import {
  GetAllProductOrder,
  GetAllCustomerOrder,
  GetOrderById,
  UpdateOrderItem,
} from "../../../services/https";

export default function EditOrder() {
  const { id } = useParams<{ id: string }>(); // รับ order_id จาก URL
  console.log("order_id: ", id);
  
  const [products, setProducts] = useState<ProductOrderInterface[]>([]);
  const [customers, setCustomers] = useState<CustomerInterface[]>([]);
  const [order, setOrder] = useState<OrderInterface[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [selectedProducts, setSelectedProducts] = useState<OrderItemInterface[]>([]);
  const [messageApi] = message.useMessage();
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);

  const selectedProductsMap = selectedProducts.reduce(
    (acc, item) => ({ ...acc, [item.ProductID!]: item.Quantity }),
    {} as { [productId: number]: number }
  );

  const getProductOrder = async () => {
    let res = await GetAllProductOrder();
    if (res.status === 200) {
      setProducts(res.data);
    } else {
      setProducts([]);
      messageApi.error(res.data.error || "Failed to fetch products");
    }
  };

  const getCustomerOrder = async () => {
    let res = await GetAllCustomerOrder();
    if (res.status === 200) {
      setCustomers(res.data);
    } else {
      setCustomers([]);
      messageApi.error(res.data.error || "Failed to fetch customers");
    }
  };

  const getOrderItems = async () => {
    if (!id) return;
    try {
      const res = await GetOrderById(id); // เรียก API เพื่อดึงข้อมูล Order
      if (res.status === 200) {
        const orderData = res.data;
        setOrder(orderData);
  
        // เซ็ตค่า selectedCustomerId จากข้อมูล order
        setSelectedCustomerId(orderData.CustomerID?.toString() || "");
  
        // เซ็ตค่า selectedProducts จากรายการสินค้าใน order
        const mappedOrderItems = orderData.OrderItem.map((item: any) => ({
          ProductID: item.ProductID,
          Quantity: item.Quantity,
          Price: item.Price,
        }));
        setSelectedProducts(mappedOrderItems);
      } else {
        messageApi.error(res.data.error || "Failed to fetch order items");
      }
    } catch (error) {
      messageApi.error("Failed to fetch order items");
    }
  };
  

  useEffect(() => {
    getProductOrder();
    getCustomerOrder();
    getOrderItems(); // ดึงข้อมูล OrderItem เมื่อโหลดหน้า
  }, []);
  console.log("order: ", order);
  console.log("selectedProducts: ", selectedProducts);
  
  const handleAddProduct = (productId: number) => {
    setSelectedProducts((prev) => {
      const existingProduct = prev.find((item) => item.ProductID === productId);
      if (existingProduct) {
        return prev.map((item) =>
          item.ProductID === productId
            ? { ...item, Quantity: item.Quantity + 1 }
            : item
        );
      }
      return [...prev, { ProductID: productId, Quantity: 1, Price: 0 }];
    });
  };

  const handleRemoveProduct = (productId: number) => {
    setSelectedProducts((prev) => {
      const existingProduct = prev.find((item) => item.ProductID === productId);
      if (existingProduct?.Quantity === 1) {
        return prev.filter((item) => item.ProductID !== productId);
      }
      return prev.map((item) =>
        item.ProductID === productId
          ? { ...item, Quantity: item.Quantity - 1 }
          : item
      );
    });
  };

  const handleCheckout = async () => {
    if (!selectedCustomerId) {
      message.error("Please select a customer!");
      return;
    }
  
    if (selectedProducts.length === 0) {
      message.error("Please select at least one product!");
      return;
    }
  
    const payload: OrderSaveInterface = {
      CustomerID: Number(selectedCustomerId),
      OrderItem: selectedProducts.map((item) => {
        const product = products.find((p) => p.ID === item.ProductID);
        
        if (!product) {
          // If the product is not found, skip this item or handle error
          return {
            ProductID: item.ProductID,
            Quantity: item.Quantity,
            Price: 0,  // If product price is not found, set it to 0 or handle accordingly
          };
        }
  
        const price = product.ProductPrice ? product.ProductPrice * item.Quantity : 0;
  
        return {
          ProductID: item.ProductID,
          Quantity: item.Quantity,
          Price: price,  // Ensure price is properly calculated here
        };
      }),
    };
  
    try {
      const res = await UpdateOrderItem(id!, payload);  // Update the order with the new data
      if (res.status === 200) {
        message.success("Order updated successfully");
        setIsConfirmationOpen(true);
      } else {
        message.error(res.data.error || "Failed to update order");
      }
    } catch (error) {
      message.error("Failed to update order");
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
          <h1 className="text-2xl font-bold text-gray-900">Edit Order</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Available Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.ID}
                  product={product}
                  quantity={
                    selectedProducts.find((item) => item.ProductID === product.ID)?.Quantity || 0
                  }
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
              onSelectCustomer={(id: string) => setSelectedCustomerId(id)}
            />
            <OrderSummary
              selectedProducts={selectedProductsMap}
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
        customer={customers.find((c) => c.ID.toString() === selectedCustomerId) || { ID: 0 }}
        onReset={() => {
          setSelectedCustomerId("");
          setSelectedProducts([]);
        }}
      />
    </div>
  );
}
