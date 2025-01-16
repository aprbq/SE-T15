import React, { useEffect, useState} from "react";
import { Button, Form, Input, message, Select } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { ProductInterface, SupplierInterface, CategoryInterface } from "../../interfaces/InterfaceFull";
import { GetAllSupplier, GetSupplierById, UpdateProduct } from "../../services/https/index";
import axios from "axios";


const ProductEdit: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: any }>();
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [category, setCategory] = useState<CategoryInterface[]>([]);
  const [filteredSupplier, setFilteredSupplier] = useState<SupplierInterface[]>([]);
  const [supplier, setSupplier] = useState<SupplierInterface[]>([]);
  
  

  const getProductById = async (id: string) => {
    console.log('getProductById triggered with id:', id);
    let res = await axios.get(`http://localhost:8000/product/${id}`);
    console.log("res",res)
    if (res.status == 200) {
      form.setFieldsValue({
        ProductName: res.data.ProductName,
        ProductPrice: res.data.ProductPrice,
        CategoryID: res.data.CategoryID,
        SupplierID: res.data.SupplierID,
      });
    } else {
      messageApi.open({
        type: "error",
        content: "Product not found",
      });
      setTimeout(() => {
        navigate("/product");
      }, 500);
    }
  };

  const onFinish = async (values: ProductInterface) => {
    let payload = {
      ...values,
    };
    console.log(payload)
    const res = await UpdateProduct(id, values);
    if (res.status == 200) {
      messageApi.open({
        type: "success",
        content: "update successsfully",
      });
      setTimeout(() => {
        navigate("/product");
      }, 500);
    } else {
      messageApi.open({
        type: "error",
        content: "error update",
      });
    }
  };

  useEffect(() => {
    getProductById(id);

    const fetchCategory = async () => {
        try {
          const response = await axios.get("http://localhost:8000/category");
          setCategory(response.data);
        } catch (error) {
          message.error("Failed to load transaction types");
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
    fetchCategory();
    getSupplier();
  }, [id]);


  return (
    <div className="supplier-create-container">
      {contextHolder}
      <div style={{display: "flex", width:"100%"}}>
        <div style={{marginRight:"140px"}}>
            <Button style={{borderRadius:"8px"}} type="primary" className="btn-1"
                onClick={() => navigate(`/product`)}>
                BACK
            </Button>
        </div>
        <div>
            <h1 className="front-2" style={{color:"white"}}>Edit Product</h1>
        </div>
      </div>
      <div>      
        <Form
          name="supplier-create-form"
          form={form}
          layout="vertical"
          onFinish={onFinish}
          className="supplier-form"
        >
          <Form.Item
            label="Product Name"
            name="ProductName"
            style={{width:"100%"}}
            rules={[{ required: true, message: "Please enter the product name" }]}
          >
            <Input placeholder="Enter product name" className="input-field" />
          </Form.Item>

          <Form.Item
            label="Product Price"
            name="ProductPrice"
            style={{width:"100%"}}
            rules={[{ required: true, message: "Please enter the product price" }]}
          >
            <Input placeholder="Enter Product Price" className="input-field" />
          </Form.Item>

          <Form.Item
              label="Supplier"
              name="SupplierID"
              rules={[{ required: true, message: "Please select a category" }]}
            >
              <Select placeholder="Select Category">
                {supplier.map((sup) => (
                  <Select.Option key={sup.ID} value={sup.ID}>
                    {sup.SupplierName}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

          <Form.Item
              label="Category"
              name="CategoryID"
              rules={[{ required: true, message: "Please select a category" }]}
            >
              <Select placeholder="Select Category">
                {category.map((cat) => (
                  <Select.Option key={cat.ID} value={cat.ID}>
                    {cat.NameCategory}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

          <Form.Item style={{width:"100%"}}>
            <Button style={{width:"100%",borderRadius:"8px"}}type="primary" htmlType="submit" className="btn-1">
              Edit Product
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default ProductEdit;
