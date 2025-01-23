import React, { useEffect, useState } from "react";
import { Button, Form, Input, message, Select } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { ProductInterface, SupplierInterface, CategoryInterface } from "../../interfaces/InterfaceFull";
import { GetAllSupplier, GetCategory, GetProductByID, UpdateProduct } from "../../services/https/index";
import '../Product/product.css';

const ProductEdit: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: any }>();
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [category, setCategory] = useState<CategoryInterface[]>([]);
  const [supplier, setSupplier] = useState<SupplierInterface[]>([]);

  const getProductById = async (id: string) => {
    try {
      const res = await GetProductByID(id);
      if (res.status === 200) {
        form.setFieldsValue({
          ProductName: res.data.ProductName,
          ProductPrice: res.data.ProductPrice.toFixed(2),
          CategoryID: res.data.CategoryID,
          SupplierID: res.data.SupplierID,
        });
      } else {
        messageApi.open({ type: "error", content: "Product not found" });
        setTimeout(() => navigate("/product"), 500);
      }
    } catch (error) {
      messageApi.open({ type: "error", content: "Error fetching product" });
    }
  };

  const onFinish = async (values: ProductInterface) => {
    const payload = { ...values, ProductPrice: parseFloat(values.ProductPrice as any) };
    try {
      const res = await UpdateProduct(id, payload);
      if (res.status === 200) {
        messageApi.open({ type: "success", content: "Update successfully" });
        setTimeout(() => navigate("/product"), 500);
      } else {
        messageApi.open({ type: "error", content: "Error updating product" });
      }
    } catch (error) {
      messageApi.open({ type: "error", content: "Error updating product" });
    }
  };

  useEffect(() => {
    getProductById(id);

    const fetchCategory = async () => {
      try {
        const res = await GetCategory();
        setCategory(res.data);
      } catch (error) {
        message.error("Failed to load categories");
      }
    };

    const fetchSupplier = async () => {
      try {
        const res = await GetAllSupplier();
        if (res.status === 200) {
          setSupplier(res.data);
        } else {
          message.error("Failed to load suppliers");
        }
      } catch (error) {
        message.error("Failed to load suppliers");
      }
    };

    fetchCategory();
    fetchSupplier();
  }, [id]);

  return (
    <div className="product-create-container">
      {contextHolder}
      <div style={{ display: "flex", width: "100%" }}>
        <Button style={{ borderRadius: "8px",backgroundColor: '#FF7236' }} type="primary" onClick={() => navigate("/product")}>
          BACK
        </Button>
        <h1 style={{ color: "white", marginLeft: "20px" }}>Edit Product</h1>
      </div>
      <Form form={form} layout="vertical" onFinish={onFinish} className="supplier-form">
        <Form.Item
          label="Product Name"
          name="ProductName"
          rules={[{ required: true, message: "Please enter the product name" }]}
        >
          <Input placeholder="Enter product name" id={"ProductName"} />
        </Form.Item>
        <Form.Item
          label="Product Price"
          name="ProductPrice"
          rules={[{ required: true, message: "Please enter the product price" }]}
        >
          <Input type="number" step="0.01" placeholder="Enter product price" id={"ProductPrice"} />
        </Form.Item>

        <Form.Item
          label="Category"
          name="CategoryID"
          rules={[{ required: true, message: "Please select a category" }]}
        >
          <Select placeholder="Select Category" id={"CategoryID"}>
            {category.map((cat) => (
              <Select.Option key={cat.ID} value={cat.ID}>
                {cat.NameCategory}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        
        <Form.Item
          label="Supplier"
          name="SupplierID"
          rules={[{ required: true, message: "Please select a supplier" }]}
        >
          <Select placeholder="Select Supplier" id={"SupplierID"}>
            {supplier.map((sup) => (
              <Select.Option key={sup.ID} value={sup.ID}>
                {sup.SupplierName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        
        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: "100%", borderRadius: "8px" , backgroundColor: '#FF7236' }}>
            Edit Product
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ProductEdit;
