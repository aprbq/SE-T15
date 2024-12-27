import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, message, Modal, Form, Input, Select } from "antd";
import { CategoryInterface } from "../../interfaces/Category";
import '../Product/product.css';

interface ProductInterface {
  ID: number;
  ProductName: string;
  ProductPrice: number;
  CategoryID: number; // รับ CategoryID จาก Backend
  SupplierName?: string;
}

const ProductTable = () => {
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [categories, setCategories] = useState<CategoryInterface[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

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

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleSubmit = async (values: { ProductName: string; ProductPrice: string; CategoryID: number }) => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/product", {
        ProductName: values.ProductName,
        ProductPrice: parseFloat(values.ProductPrice),
        CategoryID: values.CategoryID,
      });

      message.success(`Product created successfully: ${response.data.data.ProductName}`);
      form.resetFields();
      setIsModalVisible(false);
      
      // เพิ่มสินค้าที่สร้างใหม่เข้าไปที่ตำแหน่งแรกของ products array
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
      title: "ชื่อสินค้า",
      dataIndex: "ProductName",
      key: "ProductName",
      sorter: (a: ProductInterface, b: ProductInterface) =>
      a.ProductName.localeCompare(b.ProductName), // เรียงตัวอักษร
    },
    {
      title: "ราคา",
      dataIndex: "ProductPrice",
      key: "ProductPrice",
      render: (price: number) => `${price.toLocaleString()} บาท`,
      sorter: (a: ProductInterface, b: ProductInterface) => a.ProductPrice - b.ProductPrice, // เรียงราคาจากน้อยไปมาก
    },
    {
      title: "ประเภท",
      dataIndex: "CategoryID",
      key: "CategoryID",
      render: (categoryId: number) => {
        const category = categories.find((cat) => cat.ID === categoryId); // หาชื่อประเภทจาก CategoryID
        return category ? category.NameCategory : "ไม่ทราบประเภท"; // แสดงชื่อประเภท หรือข้อความ fallback
      },
    },
    {
      title: "Supplier",
      dataIndex: "SupplierName",
      key: "SupplierName",
      render: (supplier: string | undefined) => supplier || "ไม่มีข้อมูล",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontWeight: 'bold', fontSize: '30px' }}>รายการสินค้า</h1>
      <div style={{ marginBottom: "20px", textAlign: "right" }}>
        <Button type="primary" onClick={showModal}>
          เพิ่มสินค้า
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={products}
        rowKey="ID"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="เพิ่มสินค้าใหม่"
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            label="ชื่อสินค้า"
            name="ProductName"
            rules={[{ required: true, message: "กรุณาใส่ชื่อสินค้า" }]}>
            <Input placeholder="ชื่อสินค้า" />
          </Form.Item>

          <Form.Item
            label="ราคา"
            name="ProductPrice"
            rules={[{ required: true, message: "กรุณาใส่ราคา" }]}>
            <Input type="number" placeholder="ราคา" />
          </Form.Item>

          <Form.Item
            label="ประเภท"
            name="CategoryID"
            rules={[{ required: true, message: "กรุณาเลือกประเภทสินค้า" }]}>
            <Select placeholder="เลือกประเภทสินค้า">
              {categories.map((category: CategoryInterface) => (
                <Select.Option key={category.ID} value={category.ID}>
                  {category.NameCategory}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              เพิ่มสินค้า
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductTable;
