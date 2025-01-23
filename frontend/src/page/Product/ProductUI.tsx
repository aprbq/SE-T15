import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, message, Modal, Form, Input, Select, Layout, Typography, Row, Col, Space, Card } from "antd";
import { CategoryInterface } from "../../interfaces/Category";
import { EmployeeInterface, SupplierInterface } from "../../interfaces/InterfaceFull";
import { CreateProduct, DeleteProductById, GetAllProduct, GetAllSupplier, GetCategory } from "../../services/https/index";
import { GetAllEmployees } from "../../services/https/index";
import '../Product/product.css';
import w1 from "../../assets/w1.png";
import { AppstoreOutlined, SearchOutlined, PlusCircleOutlined, EditTwoTone, InboxOutlined, DollarOutlined, DeleteTwoTone } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";


const { Header } = Layout;
const { Title, Text } = Typography;

interface ProductInterface {
  ID: number;
  ProductName: string;
  ProductPrice: number;
  CategoryID: number;
  SupplierID?: number;
  EmployeeID?: number;
}

const ProductTable = () => {
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [categories, setCategories] = useState<CategoryInterface[]>([]);
  const [supplier, setSupplier] = useState<SupplierInterface[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ProductInterface[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [employee, setEmployee] = useState<EmployeeInterface[]>([]);
  const [, setSearchKeyword] = useState<string>('');
  const EmployeeID = Number(localStorage.getItem("id"));
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const [form] = Form.useForm();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await GetAllProduct();
      setProducts(response.data);
      setFilteredProducts(response.data); // Initialize filtered products with all products
    } catch (error) {
      message.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      let res = await GetCategory();
      if (res.status === 200) {
        setCategories(res.data);
      } else {
        message.error(res.data.error);
      }
    } catch (error) {
      message.error("Failed to load category.");
    }
  };

  const getSupplier = async () => {
    try {
      let res = await GetAllSupplier();
      if (res.status === 200) {
        setSupplier(res.data);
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
      message.error("Failed to load employees.");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    getSupplier();
    getEmployee();
  }, []);

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
    const filteredData = products.filter(product => {
      const productNameMatch = product.ProductName.toLowerCase().includes(value.toLowerCase());
      const supplierMatch = supplier.some(sup => sup.ID === product.SupplierID && (sup.SupplierName && sup.SupplierName.toLowerCase().includes(value.toLowerCase())));
      const productIdMatch = product.ID.toString().includes(value);
      const categoryMatch = categories.some(cat => cat.ID === product.CategoryID && (cat.NameCategory && cat.NameCategory.toLowerCase().includes(value.toLowerCase())));
      return productNameMatch || supplierMatch || productIdMatch || categoryMatch;
    });
    setFilteredProducts(filteredData);
  };
  
  const handleDelete = (id: string) => {
    Modal.confirm({
      title: "Are you sure you want to delete this Product?",
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          const res = await DeleteProductById(id);
          if (res.status === 200) {
            messageApi.success("Product deleted successfully.");
            fetchProducts(); // Refresh the product list
          } else {
            messageApi.error(res.data.error);
          }
        } catch (error) {
          messageApi.error("Failed to delete Product.");
        }
      },
    });
  };

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };
  
  const handleSubmit = async (values: { 
    ProductName: string; 
    ProductPrice: string; 
    CategoryID: number; 
    SupplierID: number; 
    EmployeeID: number 
  }) => {
    setLoading(true);
    try {
      const response = await CreateProduct({
        ProductName: values.ProductName,
        ProductPrice: parseFloat(values.ProductPrice),
        CategoryID: values.CategoryID,
        SupplierID: values.SupplierID,
        EmployeeID,
      });
  
      const newProduct = response.data.data;
  
      message.success(`Product created successfully: ${newProduct.ProductName}`);
      form.resetFields();
      setIsModalVisible(false);
  
      // เพิ่มสินค้าที่สร้างใหม่ไปอยู่บนสุดของรายการ
      setProducts(prevProducts => [newProduct, ...prevProducts]);
      setFilteredProducts(prevFilteredProducts => [newProduct, ...prevFilteredProducts]);
  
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
  

  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      key: "ID",
      sorter: (a: ProductInterface, b: ProductInterface) => a.ID - b.ID,
    },
    {
      title: (
        <>
          <InboxOutlined style={{ fontSize: '24px', color: 'rgb(255, 255, 255)', marginRight: '8px' }} />
          Product Name
        </>
      ),
      dataIndex: "ProductName",
      key: "ProductName",
      sorter: (a: ProductInterface, b: ProductInterface) =>
      a.ProductName.localeCompare(b.ProductName),
    },
    {
      title: (
        <>
          <DollarOutlined style={{ fontSize: '24px', color: 'rgb(255, 255, 255)', marginRight: '8px' }} />
          Price
        </>
      ),
      dataIndex: "ProductPrice",
      key: "ProductPrice",
      render: (price: number) => `${price.toLocaleString()} ฿`,
      sorter: (a: ProductInterface, b: ProductInterface) => a.ProductPrice - b.ProductPrice,
    },
    {
      title: "Category",
      dataIndex: "CategoryID",
      key: "CategoryID",
      render: (categoryId: number) => {
        const category = categories.find((cat) => cat.ID === categoryId);
        return category ? category.NameCategory : "ไม่ทราบประเภท";
      },
    },
    {
      title: "Supplier",
      dataIndex: "SupplierID",
      key: "SupplierID",
      render: (supplierID: number) => {
        const suppliers = supplier.find((sup) => sup.ID === supplierID);
        return suppliers ? suppliers.SupplierName : "ไม่ทราบผู้ผลิต";
      },
    },
    {
      title: "Employee",
      dataIndex: "EmployeeID",
      key: "EmployeeID",
      render: (employeeID: number) => {
        const employees = employee.find((emp) => emp.ID === employeeID);
        return employees ? employees.E_FirstName : "ไม่พบ";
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
                    placeholder="Search Product, Supplier, Category"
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
                    onSearch={handleSearch}
                  />
                </Space.Compact>
              </Col>
            </Row>
          </div>
        </Header>

        <div style={{ padding: '10px' }}>
          <div style={{ marginBottom: '10px', textAlign: 'center' }}>
            <Button type="primary" onClick={showModal} 
              style={{ backgroundColor: '#FF7236', borderColor: '#FF7236',width: '200px', // กำหนดความกว้างของปุ่ม
                height: '50px', 
                fontSize: '18px', 
                borderRadius: '8px', }}>
              Add Product
              <PlusCircleOutlined style={{ fontSize: '25px' }} />
            </Button>
          </div>
        <Card>
        <Table
          columns={columns}
          dataSource={filteredProducts}
          rowKey="ID"
          loading={loading}
          pagination={{ pageSize: 10 }}
          style={{ background: '#FFFFFF' }}
          components={{
            header: {
              cell: (props: any) => (
                <th
                  {...props}
                  style={{
                    ...props.style,
                    backgroundColor: '#10515F',
                    color: 'white',
                    fontWeight: '750',
                    padding: '16px 8px',
                    textAlign: 'center',  // จัดตัวหนังสือหัวตารางกึ่งกลาง
                    fontSize: '16px',
                  }}
                />
              ),
            },
            body: {
              cell: (props: any) => (
                <td
                  {...props}
                  style={{
                    ...props.style,
                    textAlign: 'center',  // จัดตัวหนังสือข้อมูลกึ่งกลาง
                    verticalAlign: 'middle',
                    fontSize: '16px',
                  }}
                />
              ),
            },
          }}
        />

        </Card>
          
        </div>
      </Layout>
      
      <Modal
      
        title={<div style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold",color: '#000000' }}>Add New Product</div>}
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        closable={false}
        //bodyStyle={{ backgroundColor: '#f0f0f0' }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
          }}
          
        >
          
          <Form
            form={form}
            onFinish={handleSubmit}
            layout="vertical"
            style={{ width: '100%', maxWidth: '300px' }}
          >
            <Form.Item label="ProductName" name="ProductName" rules={[{ required: true, message: 'Please Enter Product Name' }]}>
              <Input id={"ProductName"} placeholder="ProductName" />
            </Form.Item>

            <Form.Item label="Price" name="ProductPrice" rules={[{ required: true, message: 'Please Enter Product Price' }]}>
              <Input type="number" placeholder="Price" id={"ProductPrice"} />
            </Form.Item>

            <Form.Item label="Category" name="CategoryID" rules={[{ required: true, message: 'Please Select Category' }]}>
              <Select placeholder="Select Category" id={"CategoryID"}>
                {categories.map((category) => (
                  <Select.Option key={category.ID} value={category.ID}>
                    {category.NameCategory}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item label="Supplier" name="SupplierID" rules={[{ required: true, message: 'Please Select Supplier' }]}>
              <Select placeholder="Select Supplier " id={"SupplierID"}>
                {supplier.map((supplier) => (
                  <Select.Option key={supplier.ID} value={supplier.ID}>
                    {supplier.SupplierName}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button type="default" htmlType="button" loading={loading} style={{ width: '48%', marginRight: '4%', borderColor: '#FF7236' }} onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                style={{ width: '48%', left: '75%', backgroundColor: '#FF7236', borderColor: '#FF7236' }}
              >
                Add Product
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Modal>
    </div>
  );
};

export default ProductTable;
