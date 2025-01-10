import React from "react";
import { useEffect,useState } from 'react';
import { Layout, Carousel, Row, Col,message } from "antd";
import { GetWarehouses,GetAllCustomers,GetAllEmployees,GetAllProduct,GetAllSupplier } from "../../services/https/index";
import { WarehousesInterface,CustomerInterface,EmployeeInterface,ProductInterface,SupplierInterface } from "../../interfaces/InterfaceFull";
import "./Dash.css";

const { Header, Content } = Layout;

const HomePage: React.FC = () => {
  const [messageApi] = message.useMessage();
  const [warehouses, setWarehouses] = useState<WarehousesInterface[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [customers, setCustomers] = useState<CustomerInterface[]>([]);
  const [employees, setEmployees] = useState<EmployeeInterface[]>([]);
  const [supplier, setSupplier] = useState<SupplierInterface[]>([]);
  
  const WarehousesLengt = warehouses.length;
  const CustomersLengt = customers.length;
  const EmployeesLengt = employees.length;
  const ProductsLengt = products.length;
  const SupplierLengt = supplier.length;

  console.log("WarehousesLengt: ",WarehousesLengt)
  console.log("CustomersLengt: ",CustomersLengt) 
  console.log("EmployeesLengt: ",EmployeesLengt)
  console.log("ProductsLengt: ",ProductsLengt)
  console.log("SupplierLengt: ",SupplierLengt)

  const carouselContent = [
    "Welcome to Our Team!",
    "Collaborate",
    "Together We Achieve More",
    "Striving for Success",
  ];

  const getWarehouses = async () => {
    let res = await GetWarehouses();
   
    if (res.status == 200) {
      setWarehouses(res.data);
    } else {
      setWarehouses([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const getAllProduct = async () => {
    let res = await GetAllProduct();
   
    if (res.status == 200) {
      setProducts(res.data);
    } else {
      setProducts([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const getcustomers = async () => {
    let res = await GetAllCustomers();
    if (res) {
      setCustomers(res.data);
    }
  };

  const getEmployees = async () => {
    let res = await GetAllEmployees();
    console.log("API Response:", res);
    if (res) {
      setEmployees(res.data);
    }
  };

  const getSupplier = async () => {
    try {
      let res = await GetAllSupplier();
      if (res.status === 200) {
        setSupplier(res.data);// Initialize filtered list
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("Failed to load suppliers.");
    }
  };




  useEffect(() => {
    getWarehouses();
    getcustomers();
    getEmployees();
    getAllProduct();
    getSupplier();
    }, []);

  const sections = [
    {
      image: "../../assets/image1.jpg",
      description:
        "Our team is committed to delivering the best results through collaboration and innovation.",
    },
    {
      image: "../../assets/image2.jpg",
      description:
        "We focus on achieving success together with our collective effort and dedication.",
    },
    {
      image: "../../assets/image3.jpg",
      description:
        "Striving for excellence is at the heart of everything we do.",
    },
  ];

  return (
    <Layout className="home-layout">
      <Header className="home-header">
        <Carousel autoplay dotPosition="bottom">
          {carouselContent.map((text, index) => (
            <div key={index} className="home-carousel-slide">
              <div className="home-carousel-content">
                <h2>{text}</h2>
              </div>
            </div>
          ))}
        </Carousel>
      </Header>
      <Content className="home-content">
        {sections.map((section, index) => (
          <Row
            key={index}
            className="home-section"
            style={{ flexDirection: index % 2 === 0 ? "row" : "row-reverse" }}
          >
            <Col xs={24} md={12}>
              <div className="home-section-image">
                <img src={section.image} alt={`Section ${index + 1}`} />
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div className="home-section-description">
                <p>{section.description}</p>
              </div>
            </Col>
          </Row>
        ))}
      </Content>
    </Layout>
  );
};

export default HomePage;
