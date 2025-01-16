import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, message, Modal, Form, Input, Select, Layout, Typography, Row, Col, Space, Tag } from "antd";
import w1 from "../../assets/w1.png";
import { AppstoreOutlined, SearchOutlined, PlusCircleOutlined, EditTwoTone } from "@ant-design/icons";
import { TransactionType } from "../../interfaces/transactionType"
import { ProductInterface } from "../../interfaces/InterfaceFull"
import {GetAllProduct} from  "../../services/https/index"
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";


const { Header, Content } = Layout;
const { Title, Text } = Typography;

interface TransactionInterface {
  ID: number;
  Quantity: number;
  TransactionDate: string;
  ProductID: number;
  TransactionTypeID: number;
}

const TransactionTable = () => {
  const [transactions, setTransactions] = useState<TransactionInterface[]>([]); // เปลี่ยนเป็น transactions
  const [transactionTypes, setTransactionTypes] = useState<TransactionType[]>([]); // เปลี่ยนเป็น transactionTypes
  const [product, setProducts] = useState<ProductInterface[]>([]);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [, contextHolder] = message.useMessage();

  const [form] = Form.useForm();

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/transaction");
      setTransactions(response.data);
    } catch (error) {
      message.error("Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactionTypes = async () => {
    try {
      const response = await axios.get("http://localhost:8000/transactiontype");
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

      const response = await axios.post("http://localhost:8000/transaction", {
        Quantity: parseInt(values.Quantity),
        ProductID: values.ProductID,
        TransactionTypeID: values.TransactionTypeID,
        TransactionDate: formattedDate,
      });

      message.success(`Transaction created successfully: ${response.data.data.Quantity}`);
      form.resetFields();
      setIsModalVisible(false);
      
      setTransactions(prevTransactions => [response.data.data, ...prevTransactions]);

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
      title: "Transaction Date",
      dataIndex: "TransactionDate",
      key: "TransactionDate",
      render: (date: string) => dayjs(date).format("DD-MM-YYYY HH:mm:ss"),
    },
    {
      title: "Product Name",
      dataIndex: "ProductID",
      key: "ProductID",
      render: (ProductID: number) => {
        const products = product.find((pro) => pro.ID === ProductID);
        return products ? products.ProductName : "Unknown";
      },
    },
    {
      title: "Supplier Name",
      dataIndex: "ProductID",
      key: "SupplierName",
      render: (ProductID: number) => {
        const products = product.find((pro) => pro.ID === ProductID);
        return products && products.Supplier ? products.Supplier.SupplierName : "Unknown";
      },
    },
  
    {
      title: "Transaction Type",
      dataIndex: "TransactionTypeID",
      key: "TransactionTypeID",
      render: (transactionTypeID: number) => {
        const transactionType = transactionTypes.find((type) => type.ID === transactionTypeID);
        const typeName = transactionType ? transactionType.TransactionTypeName : "Unknown";
    
        // กำหนดสีตามประเภท IN หรือ OUT
        let color = "default";
        if (typeName === "IN") {
          color = "green";
        } else if (typeName === "OUT") {
          color = "red";
        }
    
        // ตกแต่ง Tag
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
          <div style={{ textAlign: 'center', color: 'white', maxWidth: '800px', padding: '0 24px' }}>
            <Row gutter={[16, 16]} align="middle" justify="center">
              <Col span={24}>
                <AppstoreOutlined
                  style={{ fontSize: '64px', color: 'rgba(255,255,255,0.7)', marginBottom: '16px' }}
                />
                <Title
                  level={1}
                  style={{
                    color: 'white',
                    marginBottom: '16px',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                  }}
                >
                  TRANSACTION MANAGEMENT
                </Title>
                <Text
                  style={{
                    color: 'rgba(255,255,255,0.85)',
                    fontSize: '16px',
                    display: 'block',
                    marginBottom: '24px',
                  }}
                >
                  Manage all your transactions efficiently
                </Text>
              </Col>
            </Row>
          </div>
        </Header>

        <div style={{ padding: '20px' }}>
          <div style={{ marginBottom: '10px', textAlign: 'right' }}>
            <Button
              type="primary"
              onClick={showModal}
              style={{ backgroundColor: '#FF7236', borderColor: '#FF7236' }}
            >
              Add Transaction
              <PlusCircleOutlined style={{ fontSize: '25px', color: '#ffffff' }} />
            </Button>
          </div>

          <Table
            columns={columns}
            dataSource={transactions}
            rowKey="ID"
            loading={loading}
            pagination={{ pageSize: 10 }}
          />
        </div>
      </Layout>

      <Modal
        title="Add New Transaction"
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            label="Quantity"
            name="Quantity"
            rules={[{ required: true, message: 'Please enter the quantity' }]}
          >
            <Input placeholder="Quantity" />
          </Form.Item>

          {/* <Form.Item
            label="Product ID"
            name="ProductID"
            rules={[{ required: true, message: 'Please enter the product ID' }]}
          >
            <Select placeholder="Select Product">
              {product.map((pro: any) => (
                <Select.Option key={pro.ID} value={pro.ID}>
                  {pro.ProductName}
                </Select.Option>
              ))}
            </Select>
          </Form.Item> */}

          <Form.Item
            label="Product"
            name="ProductID"
            rules={[{ required: true, message: 'Please select the product' }]}
          >
            <Select placeholder="Select Product">
              {product.map((pro: any) => (
                <Select.Option key={pro.ID} value={pro.ID}>
                  {pro.ProductName} - {pro.Supplier ? pro.Supplier.SupplierName : "No Supplier"}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>


          <Form.Item
            label="Transaction Type"
            name="TransactionTypeID"
            rules={[{ required: true, message: 'Please select the transaction type' }]}
          >
            <Select placeholder="Select Transaction Type">
              {transactionTypes.map((type: any) => (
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
          >
            <Input type="datetime-local" />
          </Form.Item>


          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              Add Transaction
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TransactionTable;
