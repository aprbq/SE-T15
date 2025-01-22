import React, { useState } from "react";
import { Button, Form, Input, message, Select } from "antd";
import { ChangePasswordEmployee, ChangePasswordCustomer } from "../../services/https/index";

const { Option } = Select;

const ResetPassword: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [userType, setUserType] = useState<string>("employee"); 

  const onFinishpassword = async (values: { email: string; new_password: string }) => {
    setLoading(true);
    try {
      if (userType === "employee") {
        await ChangePasswordEmployee(values.email, values.new_password);
        message.success("Employee password reset successfully!");
      } else if (userType === "customer") {
        await ChangePasswordCustomer(values.email, values.new_password);
        message.success("Customer password reset successfully!");
      }
    } catch (error: any) {
      message.error(
        error.response?.data?.error || "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#E7E7E7",
        color: "#072E36",
      }}
    >
      <div
        style={{
          padding: "2rem",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "bold",
          backgroundColor: "#FFFFFF",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1 style={{ color: "#FF7236", textAlign: "center" }}>Reset Password</h1>
        <Form
          name="resetPassword"
          layout="vertical"
          onFinish={onFinishpassword}
          style={{ maxWidth: "400px", margin: "auto" }}
        >
          <Form.Item
            label="User Type"
            name="userType"
            initialValue="employee"
            rules={[{ required: true, message: "Please select a user type!" }]}
          >
            <Select onChange={(value) => setUserType(value)}>
              <Option value="employee">Employee</Option>
              <Option value="customer">Customer</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="New Password"
            name="new_password"
            rules={[
              { required: true, message: "Please input your new password!" },
              { min: 8, message: "Password must be at least 8 characters long!" },
            ]}
          >
            <Input.Password placeholder="Enter new password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{
                backgroundColor: "#10515F",
                borderColor: "#10515F",
                width: "100%",
              }}
            >
              Reset Password
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default ResetPassword;
