import { useState, useEffect } from 'react';
import { Package, ArrowLeft } from 'lucide-react';
import { message } from 'antd';
import { ProductCard } from './ProductCard';
import { CustomerSelect } from './CustomerSelect';
import { OrderSummary } from './OrderSummary';
import { OrderConfirmation } from './OrderConfirmation';
import { Link } from 'react-router-dom';
import { ProductOrderInterface, CustomerInterface, OrderItemInterface, OrderSaveInterface, OrderInterface } from '../../../interfaces/InterfaceFull';
import { GetAllProductOrder, GetAllCustomerOrder, CreateOrder, GetOrderLatest } from "../../../services/https";

export function NewOrder() {
  const [products, setProducts] = useState<ProductOrderInterface[]>([]);
  const [customers, setCustomers] = useState<CustomerInterface[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [orderlatest, setOrderLatest] = useState<OrderInterface[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<OrderItemInterface[]>([]);
  const [messageApi] = message.useMessage();
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const accountid = localStorage.getItem("id");

  const GenNumber = (orderlatest: any) => {
    // ถ้าไม่มี orderlatest 
    if (!orderlatest || !orderlatest.data || !orderlatest.data.Number) {
      console.error("Invalid data received for the latest order.");
      return;
    }

    // ถ้ามี ดึง number ของ order ล่าสุดมา
    const lastOrderNumber = orderlatest.data.Number;

    // ตัด 'O' ออกแล้วแปลงส่วนที่เหลือเป็นตัวเลข
    const numberPart = lastOrderNumber.substring(1);
    const lastNumber = parseInt(numberPart, 10);

    // บวกไป 1
    const newOrderNumber = `O${(lastNumber + 1).toString().padStart(7, '0')}`;

    return newOrderNumber;  // คืนค่าหมายเลขใหม่
  };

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
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const getLatestOrder = async () => {
    let res = await GetOrderLatest();
    if (res.status === 200) {
      setOrderLatest(res.data);
    } else {
      setOrderLatest([]);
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
    getLatestOrder();
  }, []);

  const handleAddProduct = (productId: number) => {
    setSelectedProducts((prev) => {
      const existingProduct = prev.find(item => item.ProductID === productId);
      if (existingProduct) {
        return prev.map(item =>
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
      const existingProduct = prev.find(item => item.ProductID === productId);
      if (existingProduct?.Quantity === 1) {
        return prev.filter(item => item.ProductID !== productId);
      }
      return prev.map(item =>
        item.ProductID === productId
          ? { ...item, Quantity: item.Quantity - 1 }
          : item
      );
    });
  };

  const handleReset = () => {
    setSelectedCustomerId("");  // Reset the selected customer
    setSelectedProducts([]);    // Reset the selected products
  };

  const handleCloseAndReset = () => {
    setIsConfirmationOpen(false);  // ปิด Modal
    handleReset(); // รีเซ็ตข้อมูลทั้งหมด
  };

  const onFinish = async (value: Partial<OrderSaveInterface>) => {
    // สร้าง payload โดยใช้ข้อมูลจาก value
    const payload = {
      ...value,
      Number: GenNumber(orderlatest),
      OrderStatusID: 1,  // ค่าเริ่มต้น pending
      EmployeeID: Number(accountid),
      CustomerID: Number(selectedCustomerId),
      OrderItem: selectedProducts.map(item => {
        const product = products.find(p => p.ID === item.ProductID); // หาข้อมูลสินค้าจาก ProductID
        const productPrice = product?.ProductPrice || 0; // ใช้ ProductPrice จากข้อมูลสินค้า ถ้าไม่มีให้ใช้ 0

        // คำนวณราคาของสินค้าแต่ละตัว
        const price = productPrice * item.Quantity;

        return {
          ProductID: item.ProductID,
          Quantity: item.Quantity,
          Price: price,  // ราคาของสินค้าต่อชิ้น
        };
      }),
    };

    // คำนวณราคารวมทั้งหมด
    const total = payload.OrderItem.reduce((sum, item) => {
      return sum + item.Price;  // รวมราคาทั้งหมด
    }, 0);

    // เพิ่มราคารวมลงใน payload
    payload.Price = total;

    try {
      const res = await CreateOrder(payload as any);

      if (res.status === 201) {
        message.success("Order created successfully");
        setTimeout(() => {
          setIsConfirmationOpen(true);
        }, 500);
      } else {
        // Check for duplicate order number error
        if (res.data?.error?.includes("UNIQUE constraint failed: orders.number")) {
          message.error("Duplicate Order Number");
        } else {
          message.error("Order creation failed");
          console.log(res.status, res.data);
        }
      }
    } catch (error: any) {
      // Check for duplicate order number error in catch block
      if (error?.response?.data?.error?.includes("UNIQUE constraint failed: orders.number")) {
        messageApi.open({
          type: "error",
          content: "Duplicate Order Number",
        });
      } else {
        messageApi.open({
          type: "error",
          content: "Order creation failed",
        });
      }
    }
  };

  const handleCheckout = () => {
    if (!selectedCustomerId) {
      message.error("Please select a customer!");
      return;
    }

    if (selectedProducts.length === 0) {
      message.error("Please select at least one product!");
      return;
    }

    const value: Partial<OrderSaveInterface> = {
      // Include any default values required by OrderSaveInterface
    };

    onFinish(value);

  };

  return (
    <div className="min-h-screen bg-white text-primary-dark">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/order" className="p-2 hover:bg-gray rounded-lg transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <Package className="w-8 h-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900 text-blue-600">Create Order Warehouse</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Available Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.ID}
                  product={product}
                  quantity={selectedProducts.find(item => item.ProductID === product.ID)?.Quantity || 0}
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
              selectedProducts={selectedProductsMap} // Derived state
              products={products}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      <OrderConfirmation
        isOpen={isConfirmationOpen}
        onClose={handleCloseAndReset}
        selectedProducts={selectedProducts}
        products={products}
        customer={customers.find(c => c.ID.toString() === selectedCustomerId) || { ID: 0 }}
        onReset={handleReset}
      />
    </div>
  );
}
