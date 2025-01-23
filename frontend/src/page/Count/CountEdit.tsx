import { useState, useEffect } from "react";
import { PackageSearch, Warehouse, ClipboardList, MessageSquare } from "lucide-react";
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
  Typography,
} from "antd";
import {
  CloseOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  GetAvailableProducts,
  GetAvailableWarehouses,
  GetCountsById,
  UpdateCountsById,
} from "../../services/https";
import { InventoryCountsInterface, ProductInterface, WarehousesInterface } from "../../interfaces/InterfaceFull";

const { TextArea } = Input;

function InventoryCountEdit() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: any }>();
  const [messageApi, contextHolder] = message.useMessage();
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [warehouses, setWarehouses] = useState<WarehousesInterface[]>([]);
  const [, setSelectedWarehouse] = useState<string>("");
  const [, setSelectedProduct] = useState<string>("");

  const [form] = Form.useForm();

  // Fetch Initial Data
  const getProducts = async () => {
    let res = await GetAvailableProducts();
    if (res && res.data && res.data.length > 0) {
      setProducts(res.data);
    } else {
      setProducts([]);
      message.error("No products available.");
    }
  };

  const getWarehouses = async () => {
    let res = await GetAvailableWarehouses();
    if (res.status === 200) {
      setWarehouses(res.data);
    } else {
      messageApi.error("Warehouses not found");
    }
  };

  const getCountById = async (id: string) => {
    let res = await GetCountsById(id);
    if (res.status == 200) {
      
      form.setFieldsValue({
        ProductID: res.data.ProductName?.ProductName,
        WarehouseID: res.data.warehouse_name?.warehouse_name, 
        counted_quantity: res.data.counted_quantity,
        remark: res.data.remark,
      });
      setSelectedWarehouse(res.data.warehouse_name?.ID);
      setSelectedProduct(res.data.ProductName?.ID);
      form.getFieldInstance('ProductID')?.setDisabled(true);
    } else {
      messageApi.open({
        type: "error",
        content: "ไม่พบข้อมูลสินค้า",
      });
      setTimeout(() => {
        navigate("/count");
      }, 2000);
    }
  };

  const onFinish = async (values: InventoryCountsInterface) => {
    const selectedWarehouseData = warehouses.find(
      w => w.warehouse_name === values.WarehouseID,
    );
    const selectedProductData = warehouses.find(
      w => w.ProductName === values.ProductID
    );
    let payload = {
      ...values,
      WarehouseID: selectedWarehouseData?.ID, 
      ProductID: selectedProductData?.ID, 
    };
    
    const res = await UpdateCountsById(id, payload);
    if (res.status == 200) {
      messageApi.open({
        type: "success",
        content: res.data.message,
      });
      setTimeout(() => {
        navigate("/count");
      }, 2000);
    } else {
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  useEffect(() => {
    getProducts();
    getWarehouses();
    getCountById(id);
  }, []);

  return (
    <div>
      {contextHolder}
      <Card className="max-w-2xl mx-auto mt-2" style={{
        maxWidth: "600px",
        margin: "0 auto",
        marginTop: "10px",
        marginBottom: "10px",
        borderRadius: "12px",
        boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
        background: "linear-gradient(to right, #f5f7fa 0%, #f5f7fa 100%)",
        padding: "24px",
      }}>
        <div className="text-center mb-5">
          <ClipboardList className="w-12 h-12 mx-auto mb-3" style={{ color: '#FF7F50' }}/>
          <Typography.Title level={3} className="text-blue-500 mb-2">
            Edit Inventory Count
          </Typography.Title>
          <Typography.Text className="text-gray-500">
            Edit the details for your inventory count
          </Typography.Text>
        </div>

        <Form
          name="inventoryCount"
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
          autoComplete="off"
        >
          <Form.Item
            name="ProductID"
            label={
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <PackageSearch className="w-4 h-4" style={{ color: '#FF7F50' }} />
                Product
              </div>
            }
            rules={[{ required: true, message: "Please select a product!" }]}
            style={{ width: "100%" }}
          >
            <Select
            id={"ProductID"}
              placeholder="Select product"
              style={{ width: "100%" }}
              disabled={true}
              defaultValue={form.getFieldValue("ProductID")}
            >
              {products.map((item) => (
                <Select.Option value={item?.ID} key={item?.ID}>
                  {item?.ProductName}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="WarehouseID"
            label={
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Warehouse className="w-4 h-4" style={{ color: '#FF7F50' }} />
                Warehouse
              </div>
            }
            rules={[{ required: true, message: "Please select a warehouse!" }]}
            style={{ width: "100%" }}
          >
            <Select
            id={"WarehouseID"}
              placeholder="Select warehouse"
              style={{ width: "100%" }}
            >
              {warehouses.map((item) => (
                <Select.Option value={item?.warehouse_name} key={item?.ID}>
                  {item?.warehouse_name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="counted_quantity"
            label={
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <ClipboardList className="w-4 h-4" style={{ color: '#FF7F50' }} />
                Counted Quantity
              </div>
            }
            rules={[{ required: true, message: "Please enter the counted quantity!" }]}
            style={{ width: "100%" }}
          >
            <InputNumber
            id={"counted_quantity"}
              min={0}
              placeholder="Enter quantity"
              style={{ width: "100%" }}
            />
          </Form.Item>

          <Form.Item
            name="remark"
            label={
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <MessageSquare className="w-4 h-4" style={{ color: '#FF7F50' }} />
                Remarks
              </div>
            }
            style={{ width: "100%" }}
          >
            <TextArea
            id={"remark"}
              rows={4}
              placeholder="Enter remarks (if any)"
              style={{ borderRadius: "8px" }}
            />
          </Form.Item>

          <Row gutter={16} style={{ marginTop: "24px" }}>
            <Col span={12}>
              <Link to="/count">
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
                  backgroundColor: "#FF7F50",
                  borderColor: "#FF7F50",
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

export default InventoryCountEdit;