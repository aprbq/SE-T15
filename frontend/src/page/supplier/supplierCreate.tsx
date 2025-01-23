import React from "react";
import { Button, Form, Input, message } from "antd";
import { useNavigate } from "react-router-dom";
import { SupplierInterface } from "../../interfaces/InterfaceFull";
import { CreateSupplier } from "../../services/https/index";
import { ArrowLeftFromLine } from "lucide-react";

import "./supplier.css";

const SupplierCreate: React.FC = () => {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const myId = localStorage.getItem("id");

  const onFinish = async (values: SupplierInterface) => {
    console.log("SupplierAddress: ", values);
    const valuesSup: SupplierInterface = {
      ...values,
      EmployeeID: Number(myId),
    };
    try {
      const res = await CreateSupplier(valuesSup);

      if (res.status === 201) {
        messageApi.success(res.data.message);
        setTimeout(() => navigate("/Supplier"), 2000);
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("Failed to create supplier. Please try again.");
    }
  };

  return (
    <div className="supplier-create-container">
      {contextHolder}
      <div style={{ display: "flex", width: "100%" }}>
        <div style={{ marginRight: "140px" }}>
          <Button
            style={{ borderRadius: "8px" }}
            type="primary"
            className="btn-2"
            onClick={() => navigate(`/Supplier`)}
          >
            <ArrowLeftFromLine size={16} />
            BACK
          </Button>
        </div>
        <div>
          <h1 className="front-2" style={{ color: "white" }}>
            Create Supplier
          </h1>
        </div>
      </div>
      <div>
        <Form
          name="supplier-create-form"
          layout="vertical"
          onFinish={onFinish}
          className="supplier-form"
        >
          <Form.Item
            label="Supplier Name"
            name="SupplierName"
            style={{ width: "100%" }}
            rules={[
              { required: true, message: "Please enter the supplier name" },
            ]}
          >
            <Input
              placeholder="Enter supplier name"
              className="input-field"
              id={"SupplierName"}
            />
          </Form.Item>

          <Form.Item
            label="Contact Name"
            name="ContactName"
            style={{ width: "100%" }}
            rules={[
              { required: true, message: "Please enter the contact name" },
            ]}
          >
            <Input
              placeholder="Enter contact name"
              className="input-field"
              id={"ContactName"}
            />
          </Form.Item>

          <Form.Item
            label="Supplier Email"
            name="SupplierEmail"
            style={{ width: "100%" }}
            rules={[
              { required: true, message: "Please enter the supplier email" },
              { type: "email", message: "Please enter a valid email address" },
            ]}
          >
            <Input
              placeholder="Enter supplier email"
              className="input-field"
              id={"SupplierEmail"}
            />
          </Form.Item>

          <Form.Item
            label="Supplier Telephone"
            name="SupplierTel"
            style={{ width: "100%" }}
            rules={[
              {
                required: true,
                message: "Please enter the supplier telephone",
              },
              {
                pattern: /^\d{10}$/,
                message: "Telephone must be exactly 10 digits and numbers only",
              },
            ]}
          >
            <Input
              placeholder="Enter supplier telephone"
              className="input-field"
              maxLength={10}
              id={"SupplierTel"}
            />
          </Form.Item>

          <Form.Item
            label="Supplier Address"
            name="SupplierAddress"
            style={{ width: "100%" }}
            rules={[
              { required: true, message: "Please enter the supplier address" },
            ]}
          >
            <Input.TextArea
              placeholder="Enter address"
              id={"SupplierAddress"}
              className="input-field"
              style={{ width: "100%" }}
            />
          </Form.Item>

          <Form.Item style={{ width: "100%" }}>
            <Button
              style={{ width: "100%", borderRadius: "8px" }}
              type="primary"
              htmlType="submit"
              className="btn-2"
            >
              Create Supplier
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default SupplierCreate;
