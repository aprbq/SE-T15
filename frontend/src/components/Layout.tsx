import React, { useState } from "react";
import { FaLine, FaFacebook, FaEnvelope } from 'react-icons/fa';
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Layout, Menu, Avatar, Button, Drawer, Modal, Input } from "antd";
import { UserOutlined } from "@ant-design/icons";
import "./Layout.css";
import logoc from "../assets/Logocat.png";
import logocW from "../assets/LogocatW.ico";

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
      label: <Link to="/manager">Home</Link>,
      icon: <img src="../../src/assets/building.png" alt="Home" style={{ width: 24 }} />,
      visible: accessLevel === "Position_A" || accessLevel === "Position_B" || accessLevel === "Position_C" || accessLevel === "Position_D" || accessLevel === "Position_E",
    },
    {
      key: "2",
      label: <Link to="/employee">Employee</Link>,
      icon: <img src="../../src/assets/employees.png" alt="Employee" style={{ width: 24 }} />,
      visible: accessLevel === "Position_A",
    },
    {
      key: "3",
      label: <Link to="/customer">Customer</Link>,
      icon: <img src="../../src/assets/public-relation.png" alt="Customer" style={{ width: 24 }} />,
      visible: accessLevel === "Position_A",
    },
    {
      key: "4",
      label: <Link to="/warehouse">Warehouse</Link>,
      icon: <img src="../../src/assets/warehouse_menu.png" alt="Warehouse" style={{ width: 24 }} />,
      visible: accessLevel === "Position_B",
    },
    {
      key: "5",
      label: <Link to="/count">Count</Link>,
      icon: <img src="../../src/assets/calculator.png" alt="Count" style={{ width: 24 }} />,
      visible: accessLevel === "Position_B",
    },
    {
      key: "6",
      label: <Link to="/product">Products</Link>,
      icon: <img src="../../src/assets/box.png" alt="Products" style={{ width: 24 }} />,
      visible: accessLevel === "Position_C",
    },
    {
      key: "7",
      label: <Link to="/transaction">Transaction</Link>,
      icon: <img src="../../src/assets/transaction.png" alt="Transaction" style={{ width: 24 }} />,
      visible: accessLevel === "Position_C",
    },
    {
      key: "8",
      label: <Link to="/Supplier">Supplier</Link>,
      icon: <img src="../../src/assets/supplier.png" alt="Supplier" style={{ width: 24 }} />,
      visible: accessLevel === "Position_D",
    },
    {
      key: "9",
      label: <Link to="/DashboardLocation">Location</Link>,
      icon: <img src="../../src/assets/zone-picking.png" alt="Location" style={{ width: 24 }} />,
      visible: accessLevel === "Position_D",
    },
    {
      key: "10",
      label: <Link to="/order">Order</Link>,
      icon: <img src="../../src/assets/completed-task.png" alt="Order" style={{ width: 24 }} />,
      visible: accessLevel === "Position_E",
    },
    {
      key: "11",
      label: <Link to="/shipment">Shipment</Link>,
      icon: <img src="../../src/assets/distribution.png" alt="Shipment" style={{ width: 24 }} />,
      visible: accessLevel === "Position_E",
    },
    {
      key: "12",
      label: (
        <Button style={{ width: 24, marginLeft: "33px", fontWeight: "bold", color: "#FF7236" }} type="link" onClick={() => setIsPasswordModalVisible(true)}>
          Resetpassword
        </Button>
      ),
      icon: <img src="../../src/assets/reset-password.png" alt="Resetpassword" style={{ width: 24 }} />,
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
          src="../../src/assets/menu2.gif"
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
              src="../../src/assets/close.png"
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