import React, { useEffect } from "react";
import { Button, Form, Input, message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { SupplierInterface } from "../../interfaces/InterfaceFull";
import {
  GetSupplierById,
  UpdateSupplierById,
} from "../../services/https/index";
import { ArrowLeftFromLine } from "lucide-react";

import "./supplier.css";

const SupplierEdit: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: any }>();
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  const getSupplierById = async (id: string) => {
    console.log("getSupplierById triggered with id:", id);
    let res = await GetSupplierById(id);
    console.log("res", res);
    if (res.status == 200) {
      form.setFieldsValue({
        SupplierName: res.data.SupplierName,
        ContactName: res.data.ContactName,
        SupplierAddress: res.data.SupplierAddress,
        SupplierTel: res.data.SupplierTel,
        SupplierEmail: res.data.SupplierEmail,
      });
    } else {
      messageApi.open({
        type: "error",
        content: "ไม่พบข้อมูลผู้ผลิต",
      });
      setTimeout(() => {
        navigate("/Supplier");
      }, 2000);
    }
  };

  const onFinish = async (values: SupplierInterface) => {
    let payload = {
      ...values,
    };
    console.log(payload);
    const res = await UpdateSupplierById(id, values);
    if (res.status == 200) {
      messageApi.open({
        type: "success",
        content: "update successsfully",
      });
      setTimeout(() => {
        navigate("/Supplier");
      }, 2000);
    } else {
      messageApi.open({
        type: "error",
        content: "error update",
      });
    }
  };

  useEffect(() => {
    getSupplierById(id);
  }, [id]);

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
            Edit Supplier
          </h1>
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
              Edit Supplier
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default SupplierEdit;
