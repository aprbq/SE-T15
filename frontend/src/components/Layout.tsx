import React, { useState } from "react";
import { FaLine, FaFacebook, FaEnvelope } from 'react-icons/fa';
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Layout, Menu, Avatar, Button, Drawer, Modal, Input } from "antd";
import { UserOutlined } from "@ant-design/icons";
import "./Layout.css";
import logoc from "../assets/Logocat.png";
import logocW from "../assets/LogocatW.ico";
import logout_14 from "../../src/assets/close.png";
import menu_0 from "../../src/assets/menu2.gif";
import home_1 from "../../src/assets/building.png";
import lay_1 from "../../src/assets/employees.png";
import lay_2 from "../../src/assets/public-relation.png";
import lay_3 from "../../src/assets/warehouse_menu.png";
import lay_4 from "../../src/assets/calculator.png";
import lay_5 from "../../src/assets/box.png";
import lay_6 from "../../src/assets/transaction.png";
import lay_7 from "../../src/assets/supplier.png";
import lay_8 from "../../src/assets/zone-picking.png";
import lay_9 from "../../src/assets/completed-task.png";
import lay_10 from "../../src/assets/distribution.png";
import lay_11 from "../../src/assets/reset-password.png";

const { Header, Content, Footer } = Layout;

const SharedLayout: React.FC = () => {
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [drawerVisible, setDrawerVisible] = useState(false);
  const avatar = localStorage.getItem("avatar");
  const firstName = localStorage.getItem("e_firstname");
  const lastName = localStorage.getItem("e_lastname");
  const accessLevel = localStorage.getItem("access_level");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear()
    setTimeout(() => {
      navigate("/")
    }, 1000);
  };

  const toggleDrawer = () => {
    setDrawerVisible(!drawerVisible);
  };

  const validatePassword = () => {
    const storedPassword = "WAREHOUSE";
    if (password === storedPassword) {
      setIsPasswordModalVisible(false);
      navigate("/resetpassword");
    } else {
      setPasswordError("รหัสผ่านไม่ถูกต้อง");
    }
  };

  const menuItems = [
    {
      key: "1",
      label: <Link to="/home">Home</Link>,
      icon: <img src={home_1} alt="Home" style={{ width: 24 }} />,
      visible: accessLevel === "Position_A" || accessLevel === "Position_B" || accessLevel === "Position_C" || accessLevel === "Position_D" || accessLevel === "Position_E",
    },
    {
      key: "2",
      label: <Link to="/employee">Employee</Link>,
      icon: <img src={lay_1} alt="Employee" style={{ width: 24 }} />,
      visible: accessLevel === "Position_A",
    },
    {
      key: "3",
      label: <Link to="/customer">Customer</Link>,
      icon: <img src={lay_2} alt="Customer" style={{ width: 24 }} />,
      visible: accessLevel === "Position_A",
    },
    {
      key: "4",
      label: <Link to="/warehouse">Warehouse</Link>,
      icon: <img src={lay_3} alt="Warehouse" style={{ width: 24 }} />,
      visible: accessLevel === "Position_B",
    },
    {
      key: "5",
      label: <Link to="/count">Count</Link>,
      icon: <img src={lay_4} alt="Count" style={{ width: 24 }} />,
      visible: accessLevel === "Position_B",
    },
    {
      key: "6",
      label: <Link to="/product">Products</Link>,
      icon: <img src={lay_5} alt="Products" style={{ width: 24 }} />,
      visible: accessLevel === "Position_C",
    },
    {
      key: "7",
      label: <Link to="/transaction">Transaction</Link>,
      icon: <img src={lay_6} alt="Transaction" style={{ width: 24 }} />,
      visible: accessLevel === "Position_C",
    },
    {
      key: "8",
      label: <Link to="/Supplier">Supplier</Link>,
      icon: <img src={lay_7} alt="Supplier" style={{ width: 24 }} />,
      visible: accessLevel === "Position_D",
    },
    {
      key: "9",
      label: <Link to="/DashboardLocation">Location</Link>,
      icon: <img src={lay_8} alt="Location" style={{ width: 24 }} />,
      visible: accessLevel === "Position_D",
    },
    {
      key: "10",
      label: <Link to="/order">Order</Link>,
      icon: <img src={lay_9} alt="Order" style={{ width: 24 }} />,
      visible: accessLevel === "Position_E",
    },
    {
      key: "11",
      label: <Link to="/shipment">Shipment</Link>,
      icon: <img src={lay_10} alt="Shipment" style={{ width: 24 }} />,
      visible: accessLevel === "Position_E",
    },
    {
      key: "12",
      label: (
        <Button style={{ width: 24, marginLeft: "33px", fontWeight: "bold", color: "#FF7236" }} type="link" onClick={() => setIsPasswordModalVisible(true)}>
          Resetpassword
        </Button>
      ),
      icon: <img src={lay_11} alt="Resetpassword" style={{ width: 24 }} />,
      visible: accessLevel === "Position_A",
    },

  ];

  return (
    <Layout className="layout">
      <Header className="header">
        <div className="logo">
          <img src={logoc} alt="Logo" className="logo-image" />
          <span className="logo-text">WAREHOUSE</span>
        </div>
        <img
          src={menu_0}
          alt="Menu Icon"
          onClick={toggleDrawer}
          className="menu-toggle-gif"
        />
        <div className="avatar-section">
          <Avatar
            src={avatar ? `${avatar}` : undefined}
            size="large"
            icon={!avatar && <UserOutlined />}
          />
          <span className="user-name">
            {firstName} {lastName}
          </span>
          <Button
            type="link"
            onClick={handleLogout}
            className="logout-button"
            style={{ color: "white" }}
          >
            <img
              src={logout_14}
              alt="Logout"
              className="logout-icon"
            />
          </Button>
        </div>
      </Header>
      <Drawer
        title={<div className="ant-menu-title">Menu</div>}
        placement="left"
        onClose={toggleDrawer}
        visible={drawerVisible}
        className="drawer-menu"
      >
        <Menu mode="vertical">
          {menuItems
            .filter((item) => item.visible)
            .map((item) => (
              <Menu.Item key={item.key} icon={item.icon}>
                {item.label}
              </Menu.Item>
            ))}
        </Menu>

      </Drawer>
      <Content className="content">
        <Outlet />
      </Content>
      <Footer className="footer">
        <div className="footer-section">
          <div className="footer-logo">
            <img src={logocW} alt="Cat Logo" />
            <h3>WAREHOUSE</h3>
            <p>
              a concept symbolizing a centralized place for storing, organizing, and managing resources efficiently. Its purpose is to streamline operations and enhance accessibility for all stakeholders.
            </p>
            <p>
              แนวคิดที่แสดงถึงสถานที่รวมศูนย์สำหรับการจัดเก็บ จัดระเบียบ และจัดการทรัพยากรอย่างมีประสิทธิภาพ โดยมีจุดประสงค์เพื่อปรับปรุงกระบวนการทำงานและเพิ่มการเข้าถึงสำหรับผู้มีส่วนได้ส่วนเสียทุกฝ่าย
            </p>
          </div>
        </div>
        <div className="footer-section">
          <h3>Location</h3>
          <p>
            <ul>
              <li>
                <a href="https://maps.app.goo.gl/RKbRcqaycYxfNrQAA" target="_blank" rel="noopener noreferrer">
                  111, Maha Witthayalai Rd, Suranari, Mueang Nakhon Ratchasima District, Nakhon Ratchasima 30000
                </a>
              </li>
            </ul>
          </p>
        </div>
        <div className="footer-section">
          <h3>About Us</h3>
          <ul>
            <li>
              <a href="https://line.me" target="_blank" rel="noopener noreferrer">
                <FaLine /> Line
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/profile.php?id=61567770876927&sk=about" target="_blank" rel="noopener noreferrer">
                <FaFacebook /> Facebook
              </a>
            </li>
            <li>
              <a href="mailto:example@example.com">
                <FaEnvelope /> WareHouse_T15@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </Footer>

      <Modal
        title="Enter Password"
        visible={isPasswordModalVisible}
        onCancel={() => setIsPasswordModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsPasswordModalVisible(false)}
            style={{
              backgroundColor: "#ccc",
              borderColor: "#ccc",
              color: "#333",
              borderRadius: "30px",
              padding: "8px 20px",
              fontSize: "16px",
              fontWeight: "bold",
              transition: "all 0.3s ease",
            }}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" onClick={validatePassword}
            style={{
              backgroundColor: "#FF7236",
              borderColor: "#FF7236",
              color: "#fff",
              borderRadius: "30px",
              padding: "8px 20px",
              fontSize: "16px",
              fontWeight: "bold",
              transition: "all 0.3s ease",
            }}>
            Submit
          </Button>,
        ]}
        width={300}
        style={{
          maxWidth: '90%',
          borderRadius: '10px',
        }}
      >
        <Input.Password
          placeholder="Enter your password"
          value={password}
          onPressEnter={validatePassword}
          onChange={(e) => setPassword(e.target.value)}
        />
        {passwordError && <div style={{ color: 'red', marginTop: 10 }}>{passwordError}</div>}
      </Modal>
    </Layout>
  );
};

export default SharedLayout;