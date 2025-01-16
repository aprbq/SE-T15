import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Form, Input, Select, Button, Layout, Typography, message } from "antd";
import dayjs from "dayjs";
import { TransactionType } from "../../interfaces/transactionType";
import { ProductInterface } from "../../interfaces/InterfaceFull";
import { GetAllProduct } from "../../services/https/index";

const { Header, Content } = Layout;
const { Title } = Typography;

const TransactionEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [transaction, setTransaction] = useState(null);
  const [transactionTypes, setTransactionTypes] = useState<TransactionType[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [loading, setLoading] = useState(false);

  const [form] = Form.useForm();

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/transaction/${id}`);
        setTransaction(response.data);
        form.setFieldsValue({
          ...response.data,
          TransactionDate: dayjs(response.data.TransactionDate).format("DD-MM-YYYY HH:mm:ss"),
        });
      } catch (error) {
        message.error("Failed to load transaction details");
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
        message.error("Failed to load products");
      }
    };

    fetchTransaction();
    fetchTransactionTypes();
    fetchProducts();
  }, [id]);

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const formattedDate = new Date(values.TransactionDate).toISOString();
      console.log("dsjkvn,dfjv",formattedDate)
      await axios.put(`http://localhost:8000/transaction/${id}`, {
        ...values,
        TransactionDate: formattedDate,
      });
      message.success("Transaction updated successfully");
      navigate("/transaction");
    } catch (error) {
      message.error("Failed to update transaction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ backgroundColor: "#001529", padding: "0 20px" }}>
        <Title style={{ color: "#fff", lineHeight: "64px" }} level={3}>
          Edit Transaction
        </Title>
      </Header>
      <Content style={{ margin: "20px", padding: "20px", background: "#fff" }}>
        {transaction ? (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            initialValues={transaction}
          >
            <Form.Item
              label="Quantity"
              name="Quantity"
              rules={[{ required: true, message: "Please enter the quantity" }]}
            >
              <Input type="number" placeholder="Enter quantity" />
            </Form.Item>

            {/* <Form.Item
              label="Product"
              name="ProductID"
              rules={[{ required: true, message: "Please select a product" }]}
            >
              <Select placeholder="Select Product">
                {products.map((product) => (
                  <Select.Option key={product.ID} value={product.ID}>
                    {product.ProductName}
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
                {products.map((pro: any) => (
                    <Select.Option key={pro.ID} value={pro.ID}>
                      {pro.ProductName} - {pro.Supplier ? pro.Supplier.SupplierName : "No Supplier"}
                    </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              label="Transaction Type"
              name="TransactionTypeID"
              rules={[{ required: true, message: "Please select a transaction type" }]}
            >
              <Select placeholder="Select Transaction Type">
                {transactionTypes.map((type) => (
                  <Select.Option key={type.ID} value={type.ID}>
                    {type.TransactionTypeName}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              label="Transaction Date"
              name="TransactionDate"
              rules={[{ required: true, message: "Please select a transaction date" }]}
            >
              <Input type="datetime-local" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>
                Update Transaction
              </Button>
            </Form.Item>
          </Form>
        ) : (
          <p>Loading transaction data...</p>
        )}
      </Content>
    </Layout>
  );
};

export default TransactionEdit;
