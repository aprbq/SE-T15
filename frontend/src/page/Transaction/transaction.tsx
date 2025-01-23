import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, message, Modal, Form, Input, Select, Layout, Typography, Row, Col, Space, Tag, Card, DatePicker } from "antd";
import { InboxOutlined, SearchOutlined, PlusCircleOutlined, EditTwoTone, BookOutlined, CalendarOutlined } from "@ant-design/icons";
import { ProductInterface,TransactionInterface,TransactionType} from "../../interfaces/InterfaceFull";
import { CreateTransaction, GetAllProduct, GetAllTransaction, GetTransactionType } from "../../services/https/index";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import w1 from "../../assets/w1.png";


const { Header } = Layout;
const { Title, Text } = Typography;

const TransactionTable = () => {
  const [transactions, setTransactions] = useState<TransactionInterface[]>([]); 
  const [filteredTransactions, setFilteredTransactions] = useState<TransactionInterface[]>([]);
  const [transactionTypes, setTransactionTypes] = useState<TransactionType[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [, contextHolder] = message.useMessage();
  
  const [, setSearchKeyword] = useState<string>('');
  
  const [form] = Form.useForm();

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await GetAllTransaction();
      setTransactions(response.data);
      setFilteredTransactions(response.data);  // Initially set filtered data as the full transaction list
    } catch (error) {
      message.error("Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactionTypes = async () => {
    try {
      const response = await GetTransactionType();
      setTransactionTypes(response.data);
    } catch (error) {
      message.error("Failed to load transaction types");
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await GetAllProduct();
      setProducts(response.data);
    } catch (error) {
      message.error("Failed to load Product");
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchTransactionTypes();
    fetchProducts();
  }, []);

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
    const lowerCaseValue = value.toLowerCase();
  
    const filteredData = transactions.filter((transaction) => {
      // ใช้ ProductID จาก transaction เพื่อค้นหา product ที่เกี่ยวข้องจากข้อมูล products
      const product = products.find((pro) => pro.ID === transaction.ProductID);
      
      // ตรวจสอบการตรงกันของคำค้นหา
      const productNameMatch = product?.ProductName?.toLowerCase().includes(lowerCaseValue);
      const supplierMatch = product?.Supplier?.SupplierName?.toLowerCase().includes(lowerCaseValue);
      const transactionDateMatch = dayjs(transaction.TransactionDate).format("DD-MM-YYYY HH:mm").toLowerCase().includes(lowerCaseValue);
  
      return productNameMatch || supplierMatch || transactionDateMatch;
    });
  
    setFilteredTransactions(filteredData);
  };  
  
  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleSubmit = async (values: { Quantity: string; ProductID: number; TransactionTypeID: number; TransactionDate: string }) => {
    setLoading(true);
    try {
      const formattedDate = new Date(values.TransactionDate).toISOString();

      const response = await CreateTransaction({
        Quantity: parseInt(values.Quantity),
        ProductID: values.ProductID,
        TransactionTypeID: values.TransactionTypeID,
        TransactionDate: formattedDate,
      });

      message.success(`Transaction created successfully: ${response.data.data.Quantity}`);
      form.resetFields();
      setIsModalVisible(false);
      
      setTransactions((prevTransactions) => [response.data.data, ...prevTransactions]);
      setFilteredTransactions((prevTransactions) => [response.data.data, ...prevTransactions]);  // Update filtered data as well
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
      title: "Quantity",
      dataIndex: "Quantity",
      key: "Quantity",
    },
    {
      title: (
        <>
          <CalendarOutlined style={{ fontSize: '24px', color: 'rgb(255, 255, 255)', marginRight: '8px' }} />
          Transaction Date
        </>
      ),
      dataIndex: "TransactionDate",
      key: "TransactionDate",
      render: (date: string) => dayjs(date).format("DD-MM-YYYY HH:mm"),
    },
    {
      title: (
        <>
          <InboxOutlined style={{ fontSize: '24px', color: 'rgb(255, 255, 255)', marginRight: '8px' }} />
          Product Name
        </>
      ),
      dataIndex: "ProductID",
      key: "ProductID",
      render: (ProductID: number) => {
        const product = products.find((pro) => pro.ID === ProductID);
        return product ? product.ProductName : "Unknown";
      },
    },
    {
      title: "Supplier Name",
      dataIndex: "ProductID",
      key: "SupplierName",
      render: (ProductID: number) => {
        const product = products.find((pro) => pro.ID === ProductID);
        return product?.Supplier ? product.Supplier.SupplierName : "Unknown";
      },
    },
    {
      title: "Transaction Type",
      dataIndex: "TransactionTypeID",
      key: "TransactionTypeID",
      render: (transactionTypeID: number) => {
        const transactionType = transactionTypes.find((type) => type.ID === transactionTypeID);
        const typeName = transactionType ? transactionType.TransactionTypeName : "Unknown";
    
        let color = "default";
        if (typeName === "IN") {
          color = "green";
        } else if (typeName === "OUT") {
          color = "red";
        }
    
        return (
          <Tag color={color} style={{ borderRadius: "8px", fontWeight: "bold" }}>
            {typeName}
          </Tag>
        );
      },
    },
    {
      title: "Action",
      key: "action",
      width: 140,
      render: (record: TransactionInterface) => (
        <Space size="middle">
          <Button onClick={() => navigate(`/transactionEdit/${record.ID}`)}>
            <EditTwoTone twoToneColor="#10515F" />
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Layout style={{ minHeight: '100vh', background: '#FFFFFF' }}>
        {contextHolder}
        <Header style={{ background: `url(${w1}) no-repeat center center`, backgroundSize: 'cover', margin: 0, padding: 0, width: '100vw', height: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', color: 'white', maxWidth: '800px', padding: '0 24px' }}>
            <Row gutter={[16, 16]} align="middle" justify="center">
              <Col span={24}>
                <BookOutlined style={{ fontSize: '64px', color: 'rgba(255,255,255,0.7)', marginBottom: '16px' }} />
                <Title level={1} style={{ color: 'white', marginBottom: '16px', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>TRANSACTION MANAGEMENT</Title>
                <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', display: 'block', marginBottom: '24px' }}>Manage all your transactions efficiently</Text>
                <Space.Compact style={{ width: '100%', maxWidth: '600px' }}>
                  <Input.Search
                    placeholder="Search Product, Supplier, TransactionDate"
                    enterButton={<Button type="primary" icon={<SearchOutlined />} style={{ backgroundColor: '#FF7236', borderColor: '#FF7236' }}>Search</Button>}
                    size="large"
                    style={{ borderRadius: '4px' }}
                    onSearch={handleSearch}
                  />
                </Space.Compact>
              </Col>
            </Row>
          </div>
        </Header>

        <div style={{ padding: '20px' }}>
          <div style={{ marginBottom: '10px', textAlign: 'center' }}>
            <Button type="primary" onClick={showModal} style={{ backgroundColor: '#FF7236', borderColor: '#FF7236', width: '200px', height: '50px', fontSize: '18px', borderRadius: '8px' }}>
              Add Transaction <PlusCircleOutlined style={{ fontSize: '25px', color: '#ffffff' }} />
            </Button>
          </div>
        <Card>
          <Table 
            columns={columns} 
            dataSource={filteredTransactions} 
            rowKey="ID" loading={loading} 
            pagination={{ pageSize: 10 }} 
            style={{background: '#FFFFFF'}}
                components={{
                  header: {
                    cell: (props: any) => (
                      <th
                        {...props}
                        style={{
                          ...props.style,
                          backgroundColor: '#10515F',
                          color: 'white',
                          fontWeight: '700',
                          padding: '16px 8px',
                          textAlign: 'center',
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
                          textAlign: 'center',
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

      <Modal title={<div style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold", color: '#000000' }}>Add New Transaction</div>} visible={isModalVisible} onCancel={handleCancel} footer={null}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <Form form={form} onFinish={handleSubmit} layout="vertical">

            <Form.Item label="Quantity" name="Quantity" rules={[{ required: true, message: 'Please enter the quantity' }]}>
              <Input placeholder="Quantity" id={"Quantity"}/>
            </Form.Item>

            <Form.Item label="Product" name="ProductID" rules={[{ required: true, message: 'Please select the product' }]}>
              <Select placeholder="Select Product" id={"ProductID"}>
                {products.map((pro: ProductInterface) => (
                  <Select.Option key={pro.ID} value={pro.ID}>
                    {pro.ProductName} - {pro.Supplier ? pro.Supplier.SupplierName : "No Supplier"}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item label="Transaction Type" name="TransactionTypeID" rules={[{ required: true, message: 'Please select the transaction type' }]}>
              <Select placeholder="Select Transaction Type" id={"TransactionTypeID"}>
                {transactionTypes.map((type: TransactionType) => (
                  <Select.Option key={type.ID} value={type.ID}>
                    {type.TransactionTypeName}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            
            <Form.Item
              label="Transaction Date"
              name="TransactionDate"
              rules={[{ required: true, message: 'Please select the transaction date' }]}
              initialValue={dayjs()}
            >
              <DatePicker 
                id={"TransactionDate"}
                showTime={{ format: 'HH:mm' }} 
                format="YYYY-MM-DD HH:mm" 
                style={{ width: '100%' }}
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block style={{backgroundColor: '#FF7236'}}>
                Add Transaction
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Modal>
    </div>
  );
};

export default TransactionTable;
