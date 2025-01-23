import { useState, useEffect } from "react";
import {
  Button,
  Col,
  Row,
  Form,
  Input,
  Card,
  message,
  InputNumber,
  Select,
} from "antd";
import {
  CloseOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import {
  WarehousesInterface,
  WarehouseStatusesInterface,
  WarehouseTypesInterface,
  ProvinceInterface,
} from "../../interfaces/InterfaceFull";
import { Link, useNavigate } from "react-router-dom";
import {
  GetWarehouseTypes,
  GetWarehouseStatuses,
  GetProvince,
  CreateWarehouse,
} from "../../services/https";
import { Activity, Building2, Database, MapPin, TagIcon, Warehouse, Map, Mail, } from "lucide-react";

function PageWarehouseCreate() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [warehouseType, setWarehouseType] = useState<WarehouseTypesInterface[]>([]);
  const [warehouseStatus, setWarehouseStatus] = useState<WarehouseStatusesInterface[]>([]);
  const [province, setGetProvince] = useState<ProvinceInterface[]>([]);

  // Fetch Initial Data
  const fetchInitialData = async () => {
    try {
      const [typeRes, statusRes, provinceRes] = await Promise.all([
        GetWarehouseTypes(),
        GetWarehouseStatuses(),
        GetProvince(),
      ]);

      if (typeRes.status === 200) setWarehouseType(typeRes.data);
      if (statusRes.status === 200) setWarehouseStatus(statusRes.data);
      if (provinceRes.status === 200) setGetProvince(provinceRes.data);
    } catch (error) {
      messageApi.open({
        type: "error",
        content: "Error fetching initial data",
      });
      setTimeout(() => navigate("/warehouse"), 2000);
    }
  };

  const onFinish = async (values: WarehousesInterface) => {
    let res = await CreateWarehouse(values);

    if (res.status == 201) {
      messageApi.open({
        type: "success",
        content: res.data.message,
      });
      setTimeout(function () {
        navigate("/warehouse");
      }, 2000);
    } else {
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  // Initial Data Fetching
  useEffect(() => {
    fetchInitialData();
    return () => {};
  }, []);

  return (
    <div>
      {contextHolder}
      <Card
        hoverable
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          marginTop: "10px",
          marginBottom: "10px",
          borderRadius: "12px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
          background: "linear-gradient(to right, #f5f7fa 0%, #f5f7fa 100%)",
          padding: "24px", // เพิ่ม padding
        }}
      >
        {/* Header */}
        <div className="text-center mb-8">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-blue-100 rounded-full mb-3">
              <Warehouse className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Create Warehouse</h2>
            <p className="text-gray-500 mt-1">Fill in the details for your new warehouse</p> 
          </div>

        <Form
          name="basic"
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
          autoComplete="off"
        >
          {/* Warehouse Name */}
          <Form.Item
            name="warehouse_name"
            label={
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Building2 className="w-4 h-4 text-blue-500" />
                Warehouse Name
              </div>
            }
            rules={[{ required: true, message: "Please input the warehouse name!" }]}
            style={{ width: "100%" }} // เพิ่มความกว้างเต็มของ Form.Item
          >
            <Input
            id={"warehouse_name"}
              placeholder="Enter warehouse name"
              style={{
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              }}
            />
          </Form.Item>

          {/* Type and Status Row */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="warehouse_type_id"
                label={
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <TagIcon className="w-4 h-4 text-blue-500" />
                    Type
                  </div>
                }
                rules={[{ required: true, message: "Please select warehouse type!" }]}
                style={{ width: "100%" }} 
              >
                <Select
                id={"warehouse_type_id"}
                  placeholder="Select Type"
                  style={{
                    borderRadius: "8px",
                  }}
                >
                  {warehouseType.map((item) => (
                    <Select.Option value={item?.ID} key={item?.ID}>
                      {item?.warehouse_type}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="warehouse_status_id"
                label={
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Activity className="w-4 h-4 text-blue-500" />
                    Status
                  </div>
                }
                rules={[{ required: true, message: "Warehouse status is required!" }]}
                style={{ width: "100%" }}
                initialValue={4} 
              >
                <Select
                id={"warehouse_status_id"}
                  placeholder="Select Status"
                  style={{
                    borderRadius: "8px",
                  }}
                  value={4} 
                  disabled 
                >
                  <Select.Option value={4} key={4}>
                    {warehouseStatus.find((item) => item.ID === 4)?.warehouse_status || "Status Not Found"}
                  </Select.Option>
                </Select>
              </Form.Item>
            </Col>

          </Row>

          {/* Capacity */}
          <Form.Item
            name="capacity"
            label={
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Database className="w-4 h-4 text-blue-500" />
                Capacity
              </div>
            }
            rules={[
              { required: true, message: "Please input the warehouse capacity!" },
              {
                validator: (_, value) => {
                  if (value <= 0) {
                    return Promise.reject(new Error("Capacity must be a positive number!"));
                  }
                  if (value > 10000) {
                    return Promise.reject(new Error("Capacity cannot exceed 10,000!"));
                  }
                  return Promise.resolve();
                },
              },
            ]}
            style={{ width: "100%" }}             
          >
            <InputNumber
            id={"capacity"}
              min={0}
              max={10000}
              //defaultValue={0}
              style={{
                width: "100%",
                borderRadius: "8px",
              }}
               placeholder="Enter capacity"
            />
          </Form.Item>

          {/* Address */}
          <Form.Item
            name="address"
            label={
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <MapPin className="w-4 h-4 text-blue-500" />
                Address
              </div>
            }
            rules={[{ required: true, message: "Please input the warehouse address!" }]}
            style={{ width: "100%" }} 
          >
            <Input
            id={"address"}
              style={{
                width: "100%",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              }}
              placeholder="Enter full address"
            />
          </Form.Item>

          {/* Province and Zipcode */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="province_id"
                label={
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Map className="w-4 h-4 text-blue-500" />
                    Province
                  </div>
                }
                rules={[{ required: true, message: "Please select the province!" }]}
                style={{ width: "100%" }} 
              >
                <Select
                id={"province_id"}
                  placeholder="Select Province"
                  style={{
                    borderRadius: "8px",
                  }}
                >
                  {province.map((item) => (
                    <Select.Option value={item?.ID} key={item?.ID}>
                      {item?.province}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="zipcode"
                label={
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Mail className="w-4 h-4 text-blue-500" />
                    Zipcode
                  </div>
                }
                rules={[
                  { required: true, message: "Please input the zipcode!" },
                  {
                    pattern: /^\d{5}$/,
                    message: "Zipcode must be 5 digits!",
                  },
                ]}
                style={{ width: "100%" }} 
              >
                <Input
                id={"zipcode"}
                  placeholder="Enter 5-digit zipcode"
                  type="text"
                  style={{
                    borderRadius: "8px",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                  }}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Button Row */}
          <Row gutter={16} style={{ marginTop: "17px" }}>
            <Col span={12}>
              <Link to="/warehouse">
                <Button
                  block
                  icon={<CloseOutlined />}
                  style={{
                    borderRadius: "8px",
                    height: "40px",
                  }}
                >
                  Close
                </Button>
              </Link>
            </Col>
            <Col span={12}>
              <Button
                block
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                style={{
                  borderRadius: "8px",
                  height: "40px",
                  backgroundColor: "#1890ff",
                  borderColor: "#1890ff",
                }}
              >
                Save
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
}

export default PageWarehouseCreate;
