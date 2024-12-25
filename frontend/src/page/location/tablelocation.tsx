import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spin, Button, message, Typography, Modal, Select, Form } from "antd";
import { LocationInterface,LocationStatusInterface,ZoneInterface } from "../../interfaces/InterfaceFull";
import { GetAllLocation,GetAllLocationStatus,CreateLocation,GetAllZone } from "../../services/https/index";
import "./location.css";

const { Title } = Typography;

const TableLocation: React.FC = () => {
  const { warehouseID } = useParams<{ warehouseID: string }>();
  const [locations, setLocations] = useState<LocationInterface[]>([]);
  const [zone, setZone] = useState<ZoneInterface[]>([]);
  const [locationstatus, setLocationStatus] = useState<LocationStatusInterface[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentShelf, setCurrentShelf] = useState<number | null>(null);
  const [shelves, setShelves] = useState<number[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit">("add");
  const [selectedCell, setSelectedCell] = useState<{ block: number; zone: number; location?: LocationInterface } | null>(null);
  const { Option } = Select;
  const [form] = Form.useForm();

  const [products] = useState([
    { ID: 1, ProductName: "Product A" },
    { ID: 2, ProductName: "Product B" },
    { ID: 3, ProductName: "Product C" },
  ]);

  const getZone = async () => {
    let res = await GetAllZone();
    if (res.status === 200) {
      setZone(res.data);
    } else {
      setZone([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const handleAddLocation = async (values: LocationInterface) => {
    if (selectedCell && currentShelf !== null) {
      const newLocation: LocationInterface = {
        ...values,
        WarehousesID: Number(warehouseID ?? "0"),
        Shelf: currentShelf,
        ZoneID: selectedCell.zone + 1,
        Block: selectedCell.block + 1,
        LocationStatusID: Number(values.LocationStatusID)
      };
      console.log("payload ",newLocation)
      let res = await CreateLocation(newLocation);
      if (res.status === 201) {
        setLocations([...locations, newLocation]);
        messageApi.success("Location added successfully!");
        await fetchLocations();
      } else {
        messageApi.error("Failed to add location");
      }
  
      setIsModalOpen(false);
      form.resetFields();
    }
  };

  const fetchLocations = async () => {
    setLoading(true);
    try {
      const res: { status: number; data: LocationInterface[] } = await GetAllLocation();
      if (res.status === 200) {
        const filteredLocations = res.data.filter(
          (location: LocationInterface) => location.WarehousesID === parseInt(warehouseID ?? "0")
        );
        setLocations(filteredLocations);

        const uniqueShelves = [
          ...new Set(filteredLocations.map((location) => location.Shelf ?? 0)),
        ].sort((a, b) => a - b);
        setShelves(uniqueShelves);

        if (uniqueShelves.length > 0) {
          setCurrentShelf(uniqueShelves[0] ?? null);
        }
      } else {
        messageApi.error("Failed to fetch locations");
      }
    } catch (error) {
      messageApi.error("An error occurred while fetching locations");
    } finally {
      setLoading(false);
    }
  };

  const getLocationStatus = async () => {
    let res = await GetAllLocationStatus();
    if (res.status === 200) {
      setLocationStatus(res.data);
    } else {
      setLocationStatus([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };
  console.log("status :" ,locationstatus)

  useEffect(() => {
    fetchLocations();
    getLocationStatus();
    getZone();
  }, [warehouseID]);

  const filteredLocations = locations.filter(
    (location) => location.Shelf === currentShelf
  );

  const maxZones = zone.length;
  const maxBlocks = 10;

  const grid: (LocationInterface | null)[][] = Array.from(
    { length: maxBlocks },
    () => Array(maxZones).fill(null)
  );

  filteredLocations.forEach((location) => {
    const zoneIndex = (location.ZoneID ?? 1) - 1;
    const blockIndex = (location.Block ?? 1) - 1;
    if (zoneIndex < maxZones && blockIndex < maxBlocks) {
      grid[blockIndex][zoneIndex] = location;
    }
  });

  const handleCellClick = (block: number, zone: number) => {
    const location = grid[block][zone];
    if (location) {
      setSelectedCell({ block, zone, location });
      setModalType("edit");
      setIsModalOpen(true);
    } else {
      setSelectedCell({ block, zone });
      setModalType("add");
      setIsModalOpen(true);
    }
  };

  const handleDeleteLocation = () => {
    if (selectedCell?.location) {
      const updatedLocations = locations.filter((loc) => loc.ID !== selectedCell.location?.ID);
      setLocations(updatedLocations);
      messageApi.success("Location deleted successfully!");
      setIsModalOpen(false);
    }
  };

  return (
    <div>
      {contextHolder}
      {loading ? (
        <Spin tip="Loading..." />
      ) : (
        <div style={{ padding: "10px" }}>
          <Title level={3} style={{ textAlign: "center", margin: "10px" }}>
            Warehouses ID: {warehouseID} - Shelf {currentShelf}
          </Title>
          <div style={{ marginBottom: "10px", borderBottom: "0.5px solid gray" }}>
            {shelves.map((shelf) => (
              <Button
                className="btn-1"
                key={shelf}
                type="primary"
                onClick={() => setCurrentShelf(shelf)}
                disabled={currentShelf === shelf}
              >
                Shelf {shelf}
              </Button>
            ))}
          </div>
          <div
    style={{
      display: "grid",
      gridTemplateColumns: `repeat(${maxZones + 1}, 1fr)`,
      gap: "5px",
      overflowX: "scroll",
      height: "400px",
    }}
    className="scrollable-container"
  >
  <div></div>
  {Array.from({ length: maxZones }).map((_, zone) => (
    <div
      key={`zone-header-${zone}`}
      style={{
        fontWeight: "bold",
        textAlign: "center",
        padding: "10px",
        backgroundColor: "#f5f5f5",
        border: "1px solid #ddd",
        borderRadius: "4px",
      }}
    >
      Zone {zone + 1}
    </div>
  ))}
  {grid.map((row, block) => (
    <React.Fragment key={`block-row-${block}`}>
      <div
        style={{
          fontWeight: "bold",
          textAlign: "center",
          padding: "10px",
          backgroundColor: "#f5f5f5",
          border: "1px solid #ddd",
          borderRadius: "4px",
        }}
      >
        Block {block + 1}
      </div>
      {row.map((location, zone) => (
        <div
          key={`cell-${block}-${zone}`}
          onClick={() => handleCellClick(block, zone)}
          style={{
            border: "1px solid #ddd",
            borderRadius: "4px",
            padding: "8px",
            width: "200px",
            height: "80px",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            backgroundColor: location ? "#e6f7ff" : "#fff",
            cursor: "pointer",
            transition: "background-color 0.3s, transform 0.2s",
          }}
        >
          {location ? (
            <>
              <div>ID: {location.ID}</div>
              <div>Product: {location.ProductName || "None"}</div>
              <div>Qty: {location.Quantity || 0}</div>
            </>
          ) : (
            "Empty"
          )}
        </div>
      ))}
    </React.Fragment>
  ))}
</div>
        </div>
      )}

<Modal
  title={modalType === "add" ? "Add Location" : "Edit Location"}
  open={isModalOpen}
  onCancel={() => setIsModalOpen(false)}
  onOk={() => form.submit()}
  footer={
    modalType === "edit"
      ? [
          <Button key="delete" danger onClick={handleDeleteLocation}>
            Delete
          </Button>,
          <Button key="cancel" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" onClick={() => form.submit()}>
            Save
          </Button>,
        ]
      : undefined
  }
>
<Form
  form={form}
  initialValues={{
    ProductName: selectedCell?.location?.ProductName,
    Quantity: selectedCell?.location?.Quantity,
    LocationStatusID: selectedCell?.location?.LocationStatusID,
  }}
  onValuesChange={(changedValues, allValues) => {
    if (changedValues.LocationStatusID !== undefined) {
      const statusID = changedValues.LocationStatusID;

      if (statusID === 1) {
        form.setFields([
          {
            name: "ProductName",
            errors: ["Please select a product!"],
          },
        ]);
        form.setFieldsValue({ ProductName: products[0]?.ProductName });
      } else if (statusID === 2) {
        form.setFields([
          {
            name: "ProductName",
            errors: [],
          },
        ]);
        form.setFieldsValue({ ProductName: undefined });
      } else if (statusID === 3) {
        form.setFields([
          {
            name: "ProductName",
            errors: [],
          },
        ]);
      }
    }
  }}
  onFinish={(values) => {
    if (values.LocationStatusID === 3 && values.ProductName) {
      values.LocationStatusID = 1;
    }

    if (modalType === "add") {
      handleAddLocation(values as LocationInterface);
    } else {
      const updatedLocation = {
        ...selectedCell?.location,
        ProductName: values.ProductName,
        Quantity: values.Quantity,
      };
      const updatedLocations = locations.map((loc) =>
        loc.ID === selectedCell?.location?.ID ? updatedLocation : loc
      );
      setLocations(updatedLocations);
      messageApi.success("Location updated successfully!");
      setIsModalOpen(false);
      form.resetFields();
    }
  }}
>
<Form.Item
  name="LocationStatusID"
  label="Status"
  rules={[{ required: true, message: "Please select a status!" }]}
>
  <Select
    allowClear
    placeholder="Select status"
    onChange={(value) => {
      if (value === 2) {
        // รีเซ็ตค่าของ ProductName เมื่อเลือก status 2
        form.setFieldsValue({ ProductName: undefined });
      }
    }}
  >
    {locationstatus.map((item) => (
      <Option value={item.ID} key={item.StatusName}>
        {item.StatusName}
      </Option>
    ))}
  </Select>
</Form.Item>

<Form.Item
  name="ProductName"
  label="Product Name"
  rules={[
    {
      required: form.getFieldValue("LocationStatusID") === 1, // ทำให้ ProductName จำเป็นต้องกรอกเมื่อ LocationStatusID = 1
      message: "Please select a product!",
    },
  ]}
>
  <Select
    allowClear
    placeholder="Select product"
    disabled={form.getFieldValue("LocationStatusID") === 2} // เมื่อเลือก status 2 จะปิดการกรอก
  >
    {products.map((product) => (
      <Option value={product.ProductName} key={product.ID}>
        {product.ProductName}
      </Option>
    ))}
  </Select>
</Form.Item>
  <Form.Item
    name="Quantity"
    label="Quantity"
    rules={[{ required: modalType === "edit", message: "Please enter a quantity!" }]}
  >
    <input type="number" min={0} placeholder="Enter quantity" />
  </Form.Item>
</Form>
</Modal>

    </div>
  );
};

export default TableLocation;
