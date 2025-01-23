import { useState } from "react";
import { Button, Input, Form, message } from "antd";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import wareh from "../../assets/warehouse.jpg";
import title_e from "../../assets/title.png";
import people_m from "../../assets/peoplemanage.png";
import { SignIn } from "../../services/https/index";
import { SignInInterface } from '../../interfaces/SignIn';
import load from "../../../src/assets/loading.gif";

function WarehouseLogin() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: SignInInterface) => {
    setLoading(true);
    let res = await SignIn(values);

    if (res.status === 200) {
      const { token, token_type, id, access_level, avatar, e_firstname, e_lastname } = res.data;

      messageApi.success("ยินดีต้อนรับเข้าสู่ระบบจัดการเก็บคลังสินค้า");

      localStorage.setItem("isLogin", "true");
      localStorage.setItem("token", token);
      localStorage.setItem("token_type", token_type);
      localStorage.setItem("id", id);
      localStorage.setItem("access_level", access_level);
      localStorage.setItem("avatar", avatar);
      localStorage.setItem("e_firstname", e_firstname);
      localStorage.setItem("e_lastname", e_lastname);

      setTimeout(() => {
        switch (access_level) {
          case "Position_A":
          case "Position_B":
          case "Position_C":
          case "Position_D":
          case "Position_E":
            navigate("/home");
            window.location.reload();
            break;
          default:
            navigate("/noemployee");
        }
      }, 3000);
    } else {
      const errorMessage = res.data.error || "ไม่สามารถเข้าสู่ระบบได้";
      if (errorMessage === "password is incorrect") {
        messageApi.error("ข้อมูลพนักงานของคุณไม่ถูกต้องหรือไม่มีอยู่ในระบบ");
      } else {
        messageApi.error(errorMessage);
      }
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {contextHolder}
      <div className="background-square"></div>
      <div className="background-square-1"></div>
      <div className="background-square-2"></div>
      <div className="background-square-3"></div>
      <div className="background-square-4"></div>
      <div className="background-square-5"></div>
      <div className="background-square-6"></div>
      <div className="warehouse-image">
        <img src={wareh} alt="Warehouse" />
      </div>
      <div className="login-box">
        <div className="employ-image">
          <img src={people_m} alt="employ" />
        </div>
        <div className="login-content">
          <div className="title-image">
            <img src={title_e} alt="title" />
          </div>
          <div className="span" style={{margin:"auto"}}></div>
          <Form className="login-form" layout="vertical" onFinish={onFinish} style={{ width: "100%" }}>
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: "Please input your email!" }]}
              style={{width:"100%",paddingRight:"30px"}}
            >
              <Input placeholder="Enter your email" id={"email"} />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please input your password!" }]}
              style={{width:"100%",paddingRight:"30px"}}
            >
              <Input.Password placeholder="Enter your password" id={"password"} />
            </Form.Item>
            <Form.Item style={{width:"100%",paddingRight:"30px"}}>
              <Button type="primary" htmlType="submit" className="login-button" disabled={loading} style={{width:"100%"}}>
                LOGIN 
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
      {loading && (
        <div className="loading-overlay">
          <img src={load} alt="Loading..." />
        </div>
      )}
    </div>
  );
};

export default WarehouseLogin;
