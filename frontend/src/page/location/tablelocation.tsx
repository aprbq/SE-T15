import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spin, Button, message, Typography, Modal, Select, Form,InputNumber } from "antd";
import { LocationInterface,LocationStatusInterface,ZoneInterface,ProductInterface } from "../../interfaces/InterfaceFull";
import { GetAllLocation,GetAllLocationStatus,CreateLocation,GetAllZone,GetAllProduct } from "../../services/https/index";
import "./location.css";

const { Title } = Typography;

const TableLocation: React.FC = () => {
  const { warehouseID } = useParams<{ warehouseID: string }>();
  const [locations, setLocations] = useState<LocationInterface[]>([]);
  const [zone, setZone] = useState<ZoneInterface[]>([]);
  const [product, setProduct] = useState<ProductInterface[]>([]);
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
  const [isProductAndQuantityDisabled, setIsProductAndQuantityDisabled] = useState(false);
  const myId = localStorage.getItem("id");

  console.log("myid: " ,myId)

  const handleFormChange = (changedValues: any, allValues: any) => {
    if (changedValues.LocationStatusID !== undefined) {
      const isDisabled = changedValues.LocationStatusID === 2 ||  changedValues.LocationStatusID === 3;
      setIsProductAndQuantityDisabled(isDisabled);
      if (isDisabled) {
        // Reset ProductName and Quantity if LocationStatusID = 2
        form.setFieldsValue({ ProductName: undefined, Quantity: undefined });
      }
    }
  };

  const getProduct = async () => {
    let res = await GetAllProduct();
    if (res.status === 200) {
      setProduct(res.data);
    } else {
      setProduct([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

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

  const handleSaveLocation = async (values: LocationInterface) => {
    if (selectedCell && currentShelf !== null) {
      const newLocation: LocationInterface = {
        ...values,
        WarehousesID: Number(warehouseID ?? "0"),
        Shelf: currentShelf,
        ZoneID: selectedCell.zone + 1,
        Block: selectedCell.block + 1,
        LocationStatusID: Number(values.LocationStatusID),
        EmployeeID: Number(myId),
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
  
        // Ensure at least three shelves
        const uniqueShelves = [
          ...new Set(filteredLocations.map((location) => location.Shelf ?? 0)),
        ].sort((a, b) => a - b);
  
        // Add missing shelves up to 3
        const maxShelves = Math.max(3, ...uniqueShelves); // Ensures at least 3 shelves
        const defaultShelves = Array.from({ length: maxShelves }, (_, i) => i + 1);
  
        setShelves(defaultShelves);
  
        // Set current shelf to the first shelf
        setCurrentShelf(defaultShelves[0] ?? null);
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
    getProduct();
  }, [warehouseID]);

  const filteredLocations = locations.filter(
    (location) => location.Shelf === currentShelf
  );

  const maxZones = 10;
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
      form.setFieldsValue({
        ProductName: location.ProductName,
        Quantity: location.Quantity,
        LocationStatusID: location.LocationStatusID,
      });
    } else {
      setSelectedCell({ block, zone });
      setModalType("add");
      form.resetFields(); // รีเซ็ตค่าเมื่อยังไม่มี location
    }
    setIsModalOpen(true);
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
      : [
          <Button key="cancel" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" onClick={() => form.submit()}>
            Add
          </Button>,
        ]
  }
>
<Form
      form={form}
      onValuesChange={handleFormChange}
      onFinish={handleSaveLocation}
      initialValues={{
        LocationStatusID: undefined,
        ProductName: undefined,
        Quantity: undefined,
      }}
    >
      <Form.Item name="LocationStatusID" label="Status">
        <Select allowClear placeholder="Select status">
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
            required: !isProductAndQuantityDisabled,
            message: "Product Name is required.",
          },
        ]}
      >
        <Select
          allowClear
          placeholder="Select product"
          disabled={isProductAndQuantityDisabled}
        >
        {product.map((item) => (
          <Option value={item.ID} key={item.ID}>
            {item.ProductName}
          </Option>
        ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="Quantity"
        label="Quantity"
        rules={[
          {
            required: !isProductAndQuantityDisabled,
            message: "Quantity is required.",
          },
        ]}
      >
        <InputNumber
          min={0}
          placeholder="Enter quantity"
          disabled={isProductAndQuantityDisabled}
        />
      </Form.Item>
    </Form>

</Modal>

    </div>
  );
};

export default TableLocation;
