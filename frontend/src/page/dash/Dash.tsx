import React, { useEffect, useState } from "react";
import { Layout, Carousel, Row, Col, message, Button } from "antd";
import { UpOutlined } from "@ant-design/icons";
import {
  GetWarehouses,
  GetAllCustomers,
  GetAllEmployees,
  GetAllProduct,
  GetAllSupplier,
} from "../../services/https/index";
import {
  WarehousesInterface,
  CustomerInterface,
  EmployeeInterface,
  ProductInterface,
  SupplierInterface,
} from "../../interfaces/InterfaceFull";
import "./Dash.css";
import people_1 from "../../assets/ourteam.jpg";
import employ from "../../assets/teamwork.gif";
import cus from "../../assets/customer-care.gif";
import ware from "../../assets/fulfillment.gif";
import prod from "../../assets/recommendation.gif";
import suppl from "../../assets/management-consulting.gif";

const { Header, Content } = Layout;

const HomePage: React.FC = () => {
  const [messageApi] = message.useMessage();
  const [warehouses, setWarehouses] = useState<WarehousesInterface[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [customers, setCustomers] = useState<CustomerInterface[]>([]);
  const [employees, setEmployees] = useState<EmployeeInterface[]>([]);
  const [supplier, setSupplier] = useState<SupplierInterface[]>([]);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  const WarehousesLengt = warehouses.length;
  const CustomersLengt = customers.length;
  const EmployeesLengt = employees.length;
  const ProductsLengt = products.length;
  const SupplierLengt = supplier.length;

  const carouselContent = [
    {
      image: people_1,
      name: "พิมพ์พิศา พึ่งพัฒน์",
      id: "B6513566",
      Sprint_1: "ระบบจัดการสินค้า",
      Sprint_2: "ระบบรับเข้าและจ่ายออกสินค้า",
    },
    {
      image: people_1,
      name: "พชนิดา วามะกันต์",
      id: "B6524449",
      Sprint_1: "ระบบจัดการคลังสินค้า",
      Sprint_2: "ระบบการนับสินค้า",
    },
    {
      image: people_1,
      name: "ศลิษา อัตวีระพัฒน์",
      id: "B6525873",
      Sprint_1: "ระบบจัดการพนักงาน",
      Sprint_2: "ระบบจัดการลูกค้า",
    },
    {
      image: people_1,
      name: "ไชยโรจน์ สดไธสงค์",
      id: "B6526320",
      Sprint_1: "ระบบจัดการตำแหน่งเก็บสินค้า",
      Sprint_2: "ระบบจัดการซัพพลายเออร์",
    },
    {
      image: people_1,
      name: "อภิรัตน์ แสงอรุณ",
      id: "B6534707",
      Sprint_1: "ระบบจัดการคำสั่งซื้อ",
      Sprint_2: "ระบบจัดการการขนส่ง",
    },
  ];

  const sections = [
    {
      image: employ,
      description: EmployeesLengt,
      label: "จำนวนพนักงาน",
      name: "จำนวนพนักงาน",
    },
    {
      image: cus,
      description: CustomersLengt,
      label: "จำนวนลูกค้า",
      name: "จำนวนลูกค้า",
    },
    {
      image: ware,
      description: WarehousesLengt,
      label: "จำนวนคลังสินค้า",
      name: "จำนวนคลังสินค้า",
    },
    {
      image: prod,
      description: ProductsLengt,
      label: "จำนวนผลิตภัณฑ์",
      name: "จำนวนผลิตภัณฑ์",
    },
    {
      image: suppl,
      description: SupplierLengt,
      label: "จำนวนผู้จัดหา",
      name: "จำนวนผู้จัดหา",
    },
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
        setSupplier(res.data);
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
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Layout className="home-layout">
      <Header className="home-header">
        <Carousel autoplay>
          {carouselContent.map((item, index) => (
            <div key={index} className="home-carousel-slide">
              <div className="carousel-content-container">
                <div className="carousel-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="carousel-description">
                  <h2>{item.name}</h2>
                  <p>รหัสนักศึกษา: {item.id}</p>
                  <p>Sprint 1: {item.Sprint_1}</p>
                  <p>Sprint 2: {item.Sprint_2}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>

        {/* ปุ่ม Scroll */}
        <div
          className="scroll-buttons"
          style={{ display: "flex", backgroundColor: "#10515f" }}
        >
          {sections.map((section, index) => (
            <h1
              key={index}
              onClick={() =>
                document
                  .getElementById(`section-${index}`)
                  ?.scrollIntoView({ behavior: "smooth" })
                  
              }
              style={{
                cursor: "pointer",
                color: "white",
                fontSize: "12px",
                paddingLeft: "50px",
                paddingRight: "50px",
                display: "flex",
              }}
            >
              <img
                src={section.image}
                alt={`${section.name} icon`}
                style={{
                  width: "40px",
                  height: "40px",
                  marginBottom: "5px",
                  objectFit: "cover",
                  borderRadius: "50%",
                  margin: "10px",
                }}
              />
              {sections[index].name}
            </h1>
          ))}
        </div>
      </Header>

      <Content className="home-content">
        {sections.map((section, index) => (
          <>
            <Row
              id={`section-${index}`} // เพิ่ม ID
              key={index}
              className="home-section"
              style={{
                flexDirection: index % 2 === 0 ? "row" : "row-reverse",
                paddingTop: "100px",
              }}
            >
              <Col xs={24} md={12}>
                <div className="home-section-image">
                  <img src={section.image} alt="Section Icon" />
                </div>
              </Col>
              <Col xs={24} md={12}>
                <div className="home-section-description">
                  <p className="home-section-value">{section.description}</p>
                  <p className="home-section-label">{section.label}</p>
                </div>
              </Col>
            </Row>
            {index < sections.length - 1 && <hr className="home-divider" />}
          </>
        ))}
      </Content>
      {showScrollToTop && (
        <Button
          type="primary"
          shape="circle"
          icon={<UpOutlined />}
          onClick={scrollToTop}
          className="scroll-to-top-btn-cus"
          size="large"
        ></Button>
      )}
    </Layout>
  );
};

export default HomePage;
