import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Form, Input, Select, Button, Layout, message } from "antd";
import dayjs from "dayjs";
import { TransactionType } from "../../interfaces/transactionType";
import { ProductInterface } from "../../interfaces/InterfaceFull";
import { GetAllProduct, GetTransactionByID, GetTransactionType, UpdateTransaction } from "../../services/https/index";
import '../Product/product.css';
import Load from "../../../src/assets/loading.gif";


const TransactionEdit = () => {
  const { id } = useParams<{ id: any }>();
  const navigate = useNavigate();

  const [transaction, setTransaction] = useState(null);
  const [transactionTypes, setTransactionTypes] = useState<TransactionType[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [loading, setLoading] = useState(false);

  const [form] = Form.useForm();

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 500)
    const fetchTransaction = async (id: string) => {
      try {
        const response = await GetTransactionByID(id);
        const transactionData = {
          ...response.data,
          TransactionDate: dayjs(response.data.TransactionDate).format("YYYY-MM-DDTHH:mm"),
        };
        setTransaction(transactionData);
        form.setFieldsValue(transactionData); 
      } catch (error) {
        message.error("Failed to load transaction details");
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
        message.error("Failed to load products");
      }
    };

    fetchTransaction(id);
    fetchTransactionTypes();
    fetchProducts();
  }, [id, form]);

  const handleSubmit = async (values: any) => {
    const formattedDate = new Date(values.TransactionDate).toISOString();
    const payload = {
      ...values,
      Quantity: parseInt(values.Quantity, 10), 
      TransactionDate: formattedDate,
    };

    try {
      await UpdateTransaction(id,payload);
      message.success("Transaction updated successfully");
      navigate("/transaction");
    } catch (error) {
      const err = error as any;

      if (axios.isAxiosError(err)) {
        message.error(err.response?.data?.message || "Failed to update transaction");
      } else {
        message.error("An unexpected error occurred");
      }
    }
  };

  return (
    <Layout>
      
      {loading ? (
      <div className="loading-overlay">
        <img src={Load} alt="Loading..." />
      </div>
    ) : transaction ? (
      <div className="product-create-container"> 
        <div style={{ display: "flex", width: "100%" }}>
          <Button style={{ borderRadius: "8px", backgroundColor: '#FF7236' }} type="primary" onClick={() => navigate("/transaction")}>
            BACK
          </Button>
          <h1 style={{ color: "white", marginLeft: "20px" }}>Edit Transaction</h1>
        </div>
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
            <Input type="number" min={1} placeholder="Enter quantity" id={"Quantity"} />
          </Form.Item>

          <Form.Item
            label="Product"
            name="ProductID"
            rules={[{ required: true, message: 'Please select the product' }]}
          >
            <Select placeholder="Select Product" id={"ProductID"}>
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
            <Select placeholder="Select Transaction Type" id={"TransactionTypeID"}>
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
            <Input type="datetime-local" id={"TransactionDate"} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block style={{ borderRadius: "8px", backgroundColor: '#FF7236' }}>
              Update Transaction
            </Button>
          </Form.Item>
        </Form>
      </div>
    ) : (
      <p>Loading transaction data...</p>
    )}
    </Layout>
  );
};

export default TransactionEdit;
