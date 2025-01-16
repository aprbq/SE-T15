import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, message, Modal, Form, Input, Select, Layout,Typography, Row, Col, Space} from "antd";
import { CategoryInterface } from "../../interfaces/Category";
import { EmployeeInterface, SupplierInterface } from "../../interfaces/InterfaceFull"
import { DeleteProductById, GetAllSupplier } from "../../services/https/index";
import { GetAllEmployees } from "../../services/https/index";
import '../Product/product.css';
import w1 from "../../assets/w1.png";
import { AppstoreOutlined, SearchOutlined,PlusCircleOutlined, EditTwoTone, DeleteTwoTone } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";


const { Header, Content } = Layout;
const { Title, Text } = Typography;

interface ProductInterface {
  ID: number;
  ProductName: string;
  ProductPrice: number;
  CategoryID: number; // รับ CategoryID จาก Backend
  SupplierID?: number;
  EmployeeID?: number;
}

const ProductTable = () => {
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [categories, setCategories] = useState<CategoryInterface[]>([]);
  const [supplier, setSupplier] = useState<SupplierInterface[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [filteredSupplier, setFilteredSupplier] = useState<SupplierInterface[]>([]);
  const [employee,setEmployee] = useState<EmployeeInterface[]>([]);
  const EmployeeID = Number(localStorage.getItem("id"));
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  


  

  const [form] = Form.useForm();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/product");
      setProducts(response.data);
    } catch (error) {
      message.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:8000/category");
      setCategories(response.data);
    } catch (error) {
      message.error("Failed to load categories");
    }
  };

  const getSupplier = async () => {
    try {
      let res = await GetAllSupplier();
      if (res.status === 200) {
        setSupplier(res.data);
        setFilteredSupplier(res.data); // Initialize filtered list
      } else {
        message.error(res.data.error);
      }
    } catch (error) {
      message.error("Failed to load suppliers.");
    }
  };
  const getEmployee = async () => {
    try {
      let res = await GetAllEmployees();
      if (res.status === 200) {
        setEmployee(res.data);
      } else {
        message.error(res.data.error);
      }
    } catch (error) {
      message.error("Failed to load suppliers.");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    getSupplier();
    getEmployee();
  }, []);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: "Are you sure you want to delete this product?",
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          const res = await DeleteProductById(id);
          if (res.status === 200) {
            messageApi.success("Supplier deleted successfully.");
            getSupplier(); // Refresh the supplier list
          } else {
            messageApi.error(res.data.error);
          }
        } catch (error) {
          messageApi.error("Failed to delete supplier.");
        }
      },
    });
  };

  const handleSubmit = async (values: { ProductName: string; ProductPrice: string; CategoryID: number; SupplierID: number; EmployeeID: number}) => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/product", {
        ProductName: values.ProductName,
        ProductPrice: parseFloat(values.ProductPrice),
        CategoryID: values.CategoryID,
        SupplierID: values.SupplierID,
        EmployeeID,
      });

      message.success(`Product created successfully: ${response.data.data.ProductName}`);
      form.resetFields();
      setIsModalVisible(false);
      
      
      setProducts(prevProducts => [response.data.data, ...prevProducts]);

    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        message.error(`Error: ${error.response?.data.error || "Unknown error"}`);
      } else {
        message.error("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  // คอลัมน์ของตารางสินค้า
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      key: "ID",
      sorter: (a: ProductInterface, b: ProductInterface) => a.ID - b.ID, // เรียงIDจากน้อยไปมาก
    },
    {
      title: "ProductName",
      dataIndex: "ProductName",
      key: "ProductName",
      sorter: (a: ProductInterface, b: ProductInterface) =>
      a.ProductName.localeCompare(b.ProductName), // เรียงตัวอักษร
    },
    {
      title: "Price",
      dataIndex: "ProductPrice",
      key: "ProductPrice",
      render: (price: number) => `${price.toLocaleString()} ฿`,
      sorter: (a: ProductInterface, b: ProductInterface) => a.ProductPrice - b.ProductPrice, // เรียงราคาจากน้อยไปมาก
    },
    {
      title: "Category",
      dataIndex: "CategoryID",
      key: "CategoryID",
      render: (categoryId: number) => {
        const category = categories.find((cat) => cat.ID === categoryId); // หาชื่อประเภทจาก CategoryID
        return category ? category.NameCategory : "ไม่ทราบประเภท"; // แสดงชื่อประเภท หรือข้อความ fallback
      },
    },
    {
      title: "Supplier",
      dataIndex: "SupplierID",
      key: "SupplierID",
      render: (supplierID: number) => {
        const suppliers = supplier.find((sup) => sup.ID === supplierID); // หาชื่อประเภทจาก CategoryID
        return suppliers ? suppliers.SupplierName : "ไม่ทราบผู้ผลิต"; // แสดงชื่อประเภท หรือข้อความ fallback
      },
    },
    {
      title: "Employee",
      dataIndex: "EmployeeID",
      key: "EmployeeID",
      render: (employeeID: number) => {
        const employees = employee.find((emp) => emp.ID === employeeID); // หาชื่อประเภทจาก CategoryID
        return employees ? employees.E_FirstName : "ไม่พบ"; // แสดงชื่อประเภท หรือข้อความ fallback
      },
    },
    {
      title: "Action",
      key: "action",
      width: 140,
      render: (record: ProductInterface) => (
        <Space size="middle">
          <Button onClick={() => navigate(`/productEdit/${record.ID}`)}>
            <EditTwoTone twoToneColor="#10515F" />
          </Button>
          <Button onClick={() => handleDelete(record.ID?.toString() || "")}>
            <DeleteTwoTone twoToneColor="#FF7236" />
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
  <Layout style={{ minHeight: '100vh', background: '#FFFFFF' }}>
    {contextHolder}
    <Header
      style={{
        background: `url(${w1}) no-repeat center center`,
        backgroundSize: 'cover',
        margin: 0,
        padding: 0,
        width: '100vw',
        height: '40vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          color: 'white',
          maxWidth: '800px',
          padding: '0 24px',
        }}
      >
        <Row gutter={[16, 16]} align="middle" justify="center">
          <Col span={24}>
            <AppstoreOutlined
              style={{
                fontSize: '64px',
                color: 'rgba(255,255,255,0.7)',
                marginBottom: '16px',
              }}
            />
            <Title
              level={1}
              style={{
                color: 'white',
                marginBottom: '16px',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
              }}
            >
              PRODUCT MANAGEMENT
            </Title>

            <Text
              style={{
                color: 'rgba(255,255,255,0.85)',
                fontSize: '16px',
                display: 'block',
                marginBottom: '24px',
              }}
            >
              Optimize your inventory, streamline operations, and drive efficiency
            </Text>

            <Space.Compact style={{ width: '100%', maxWidth: '600px' }}>
              <Input.Search
                placeholder="Search Product,Supplier,Category"
                enterButton={
                  <Button
                    type="primary"
                    icon={<SearchOutlined />}
                    style={{
                      backgroundColor: '#FF7236',
                      borderColor: '#FF7236',
                    }}
                  >
                    Search
                  </Button>
                }
                size="large"
                style={{ borderRadius: '4px' }}
              />
            </Space.Compact>
          </Col>
        </Row>
      </div>
    </Header>

    {/* ส่วนของปุ่มและตารางสินค้า */}
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '10px', textAlign: 'right' }}>
      
        <Button type="primary"  onClick={showModal} style={{backgroundColor: '#FF7236',borderColor: '#FF7236'}} >
          Add Product
          <PlusCircleOutlined
           style={{
            fontSize: '25px',
            color: '#ffffff',
            
          }}
          />
        </Button>
      
      </div>

      {/* ตารางสินค้า */}
      <Table
        columns={columns}
        dataSource={products}
        rowKey="ID"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  </Layout>

  {/* Modal เพิ่มสินค้า */}
  <Modal
    title="Add New Product"
    visible={isModalVisible}
    onCancel={handleCancel}
    footer={null}
  >
    <Form form={form} onFinish={handleSubmit} layout="vertical">
      <Form.Item
        label="ProductName"
        name="ProductName"
        rules={[{ required: true, message: 'กรุณาใส่ชื่อสินค้า' }]}
      >
        <Input placeholder="ProductName" />
      </Form.Item>

      <Form.Item
        label="Price"
        name="ProductPrice"
        rules={[{ required: true, message: 'กรุณาใส่ราคา' }]}
      >
        <Input type="number" placeholder="Price" />
      </Form.Item>

      <Form.Item
        label="Category"
        name="CategoryID"
        rules={[{ required: true, message: 'กรุณาเลือกประเภทสินค้า' }]}
      >
        <Select placeholder="เลือกประเภทสินค้า">
          {categories.map((category: CategoryInterface) => (
            <Select.Option key={category.ID} value={category.ID}>
              {category.NameCategory}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        label="Supplier"
        name="SupplierID"
        rules={[{ required: true, message: 'Please Select Supplier' }]}
      >
        <Select placeholder="Select Supplier">
          {supplier.map((supplier: SupplierInterface) => (
            <Select.Option key={supplier.ID} value={supplier.ID}>
              {supplier.SupplierName}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          Add Product
        </Button>
      </Form.Item>
    </Form>
  </Modal>
</div>


  );
};

export default ProductTable;
