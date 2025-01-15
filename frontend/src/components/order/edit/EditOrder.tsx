import { useState, useEffect } from "react";
import { FilePenLine , ArrowLeft } from "lucide-react";
import { message } from "antd";
import { ProductCard } from "./ProductCardEdit";
import { OrderSummary } from "../create/OrderSummary";
import { OrderConfirmation } from "../create/OrderConfirmation";
import { Link, useParams } from "react-router-dom";
import {
  ProductOrderInterface,
  OrderItemInterface,
  OrderSaveInterface,
  OrderInterface,
} from "../../../interfaces/InterfaceFull";
import {
  GetAllProductOrder,
  GetOrderById,
  UpdateOrderItemByOrderId,
} from "../../../services/https";

export default function EditOrder() {
  const { id } = useParams<{ id: string }>(); // รับ order_id จาก URL
  console.log("order_id: ", id);

  const [products, setProducts] = useState<ProductOrderInterface[]>([]);
  const [order, setOrder] = useState<OrderInterface | null>(null);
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

  const getOrderItems = async () => {
    if (!id) return;
    try {
      const res = await GetOrderById(id); // เรียก API เพื่อดึงข้อมูล Order
      if (res.status === 200) {
        const orderData = res.data;
        setOrder(orderData);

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
    getOrderItems(); // ดึงข้อมูล OrderItem เมื่อโหลดหน้า
  }, []);

  console.log("order edit: ", order);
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
    if (!order) {
      message.error("Order data is not loaded!");
      return;
    }
  
    if (selectedProducts.length === 0) {
      message.error("Please select at least one product!");
      return;
    }
  
    const payload: OrderSaveInterface = {
      ID: order?.ID || 0,
      Number: order?.Number || "",
      Price: selectedProducts.reduce((total, item) => {
        const product = products.find((p) => p.ID === item.ProductID);
        return total + (product?.ProductPrice || 0) * item.Quantity;
      }, 0),
      OrderStatusID: order?.OrderStatusID || 0,
      EmployeeID: order?.EmployeeID || 0,
      CustomerID: order?.CustomerID || 0,
      OrderItem: selectedProducts.map((item) => {
        const product = products.find((p) => p.ID === item.ProductID);
        return {
          ProductID: item.ProductID as number,
          Quantity: item.Quantity,
          Price: product?.ProductPrice ? product.ProductPrice * item.Quantity : 0,
        };
      }),
    };
  
    console.log("payload: ", payload);
  
    try {
      const res = await UpdateOrderItemByOrderId(id!, payload); // Update the order with the new data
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
          <FilePenLine className="w-8 h-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Edit <span className="text-blue-600">"{order?.Number}"</span></h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Available Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {products
                  .filter((product) =>
                    selectedProducts.some((item) => item.ProductID === product.ID) // กรองเฉพาะสินค้าที่มีใน selectedProducts
                  )
                  .map((product) => (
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
        customer={order?.Customer || { ID: 0 }}
        onReset={() => {
          setSelectedProducts([]);
        }}
      />
    </div>
  );
}
