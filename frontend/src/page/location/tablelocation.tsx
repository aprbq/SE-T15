import React, { useEffect, useState } from "react";
import { PackageSearch, List, Badge } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import zoneImge from "../../../src/assets/zone-picking.png";
import load from "../../../src/assets/loading.gif";
import {
  Button,
  message,
  Typography,
  Modal,
  Select,
  Form,
  InputNumber,
} from "antd";
import {
  LocationInterface,
  LocationStatusInterface,
  ZoneInterface,
  ProductInterface,
  WarehousesInterface,
} from "../../interfaces/InterfaceFull";
import {
  GetAllLocation,
  GetAllLocationStatus,
  CreateLocation,
  GetAllZone,
  GetAllProduct,
  CreateProductLocation,
  DeleteLocationById,
  UpdateLocationById,
  UpdateProductLocationByLocationId,
  GetProductLocationByLocationId,
  DeleteProductLocationByLocationId,
  GetWarehouses,
} from "../../services/https/index";
import "./location.css";

const { Title } = Typography;

const TableLocation: React.FC = () => {
  const { warehouseID } = useParams<{ warehouseID: string }>();
  const [warehouse, setWarehouse] = useState<WarehousesInterface[]>([]);
  const [locations, setLocations] = useState<LocationInterface[]>([]);
  const [zone, setZone] = useState<ZoneInterface[]>([]);
  const [product, setProduct] = useState<ProductInterface[]>([]);
  const [locationstatus, setLocationStatus] = useState<
    LocationStatusInterface[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [currentShelf, setCurrentShelf] = useState<number | null>(null);
  const [shelves, setShelves] = useState<number[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit">("add");
  const [selectedCell, setSelectedCell] = useState<{
    block: number;
    zone: number;
    location?: LocationInterface;
  } | null>(null);
  const [valueLocation, setValueLocation] = useState<{
    block: number;
    zone: number;
  } | null>(null);
  const { Option } = Select;
  const [form] = Form.useForm();
  const [isProductAndQuantityDisabled, setIsProductAndQuantityDisabled] =
    useState(false);
  const myId = localStorage.getItem("id");
  const maxZones = zone.length;
  const l = locations.length;
  const maxBlocks = 10;

  console.log("l: ", l);

  const handleFormChange = async (changedValues: any) => {
    if (changedValues.LocationStatusID !== undefined) {
      const isDisabled =
        changedValues.LocationStatusID === 2 ||
        changedValues.LocationStatusID === 3;
      setIsProductAndQuantityDisabled(isDisabled);

      if (isDisabled) {
        // Reset ProductName and Quantity if LocationStatusID = 2 or 3
        form.setFieldsValue({ ProductID: undefined, Quantity: undefined });
      } else if (changedValues.LocationStatusID === 1) {
        // Fetch and populate data when LocationStatusID is 1
        try {
          const location = selectedCell?.location; // Get current location
          if (location && location.ID) {
            const productLocationRes = await GetProductLocationByLocationId(
              location.ID.toString()
            );

            if (productLocationRes.status === 200 && productLocationRes.data) {
              const productLocation = productLocationRes.data;

              // Populate form with existing data
              form.setFieldsValue({
                ProductID: productLocation.ProductID,
                Quantity: productLocation.Quantity,
                LocationStatusID: 1, // Ensure the status remains as 1
              });
            } else {
              // Reset values if no data is found
              form.setFieldsValue({
                ProductID: undefined,
                Quantity: undefined,
                LocationStatusID: 1,
              });
            }
          }
        } catch (error) {
          console.error("Error fetching ProductLocation:", error);
        }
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

  const getWarehouse = async () => {
    let res = await GetWarehouses();
    if (res.status === 200) {
      setWarehouse(res.data);
    } else {
      setWarehouse([]);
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

      console.log("payload ", newLocation);

      try {
        if (Number(values.LocationStatusID) === 1) {
          // ตรวจสอบว่า Quantity อยู่ในช่วงที่ถูกต้อง
          if (values.Quantity === undefined || values.Quantity < 1 || values.Quantity > 1000000) {
            messageApi.error("Quantity must be between 1 and 1,000,000.");
            return; // หยุดการทำงานถ้าค่าไม่ถูกต้อง
          }
          const res = await CreateLocation(newLocation);

          if (res.status === 201) {
            // Location saved successfully
            setLocations((prevLocations) => [...prevLocations, newLocation]);
            messageApi.success("Location added successfully!");

            if (Number(values.LocationStatusID) === 1) {
              // Step 2: Prepare the ProductLocation payload
              const productLocationPayload = {
                ProductID: values.ProductID, // Assuming ProductID is part of values
                Quantity: values.Quantity, // Assuming Quantity is part of values
                LocationID: res.data.data, // Use the location ID returned from CreateLocation
              };

              console.log("productLocationPayload", productLocationPayload);

              // Step 3: Save to ProductLocation table
              const productLocationRes = await CreateProductLocation(
                productLocationPayload
              );

              if (productLocationRes.status === 201) {
                messageApi.success("Product location added successfully!");
              } else {
                messageApi.error("Failed to add product location");
              }
            }
          } else {
            messageApi.error("Failed to add location");
          }
        }else{
          const res = await CreateLocation(newLocation);

          if (res.status === 201) {
            // Location saved successfully
            setLocations((prevLocations) => [...prevLocations, newLocation]);
            messageApi.success("Location added successfully!");

            if (Number(values.LocationStatusID) === 1) {
              // Step 2: Prepare the ProductLocation payload
              const productLocationPayload = {
                ProductID: values.ProductID, // Assuming ProductID is part of values
                Quantity: values.Quantity, // Assuming Quantity is part of values
                LocationID: res.data.data, // Use the location ID returned from CreateLocation
              };

              console.log("productLocationPayload", productLocationPayload);

              // Step 3: Save to ProductLocation table
              const productLocationRes = await CreateProductLocation(
                productLocationPayload
              );

              if (productLocationRes.status === 201) {
                messageApi.success("Product location added successfully!");
              } else {
                messageApi.error("Failed to add product location");
              }
            }
          } else {
            messageApi.error("Failed to add location");
          }
        }
        // Step 1: Save the location first
      } catch (error) {
        console.error("Error saving location or product location:", error);
        messageApi.error("An error occurred while saving the location");
      } finally {
        setIsModalOpen(false);
        await fetchLocations();
        setCurrentShelf(newLocation.Shelf ?? null);
        form.resetFields();
      }
    }
  };


  const fetchLocations = async () => {
    setLoading(true);
    try {
      const res: { status: number; data: LocationInterface[] } =
        await GetAllLocation();
      if (res.status === 200) {
        // Filter locations based on the selected warehouse
        const filteredLocations = res.data.filter(
          (location: LocationInterface) =>
            location.WarehousesID === parseInt(warehouseID ?? "0")
        );
        setLocations(filteredLocations);

        // Ensure at least 3 unique shelves
        const uniqueShelves = [
          ...new Set(filteredLocations.map((location) => location.Shelf ?? 0)),
        ].sort((a, b) => a - b);

        // Ensure there are at least 3 shelves
        const minShelves = 3;
        const shelvesCount = Math.max(minShelves, uniqueShelves.length);
        const defaultShelves = Array.from(
          { length: shelvesCount },
          (_, i) => i + 1
        );

        setShelves(defaultShelves);

        // Set current shelf to the first one in the list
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

  const handleUpdateLocation = async (values: LocationInterface) => {
    Modal.confirm({
      title: "Are you sure you want to Edit this location?",
      content: "This action cannot be undone.",
      okText: "Yes, Edit",
      cancelText: "Cancel",
      onOk: async () => {
        if (selectedCell?.location?.ID) {
          try {

            const updatedLocation: LocationInterface = {
              ...values,
              WarehousesID: Number(warehouseID ?? "0"),
              Shelf: currentShelf ?? 0,
              ZoneID: selectedCell.zone + 1,
              Block: selectedCell.block + 1,
              LocationStatusID: Number(values.LocationStatusID),
              EmployeeID: Number(myId),
            };

            console.log("Updating payload: ", updatedLocation);

            if (Number(values.LocationStatusID) === 1) {
              if (values.Quantity === undefined || values.Quantity < 1 || values.Quantity > 1000000) {
                messageApi.error("Quantity must be between 1 and 1,000,000.");
                return; // หยุดการทำงานถ้าค่าไม่ถูกต้อง
              }
              const res = await UpdateLocationById(
                selectedCell.location.ID.toString(),
                updatedLocation
              );

              if (res.status === 200) {
                messageApi.success("Location updated successfully!");
                const productLocationPayload = {
                  ProductID: values.ProductID,
                  Quantity: values.Quantity,
                  LocationID: selectedCell.location.ID, // ใช้ LocationID เดิม
                };

                const productLocationRes = await GetProductLocationByLocationId(
                  selectedCell.location.ID.toString()
                );

                if (
                  productLocationRes.status === 200 &&
                  productLocationRes.data
                ) {
                  // ถ้ามีข้อมูลอยู่แล้ว ให้ทำการ Update
                  const productLocationUpdateRes =
                    await UpdateProductLocationByLocationId(
                      selectedCell.location.ID.toString(),
                      productLocationPayload
                    );

                  if (productLocationUpdateRes.status === 200) {
                    messageApi.success(
                      "Product location updated successfully!"
                    );
                  } else {
                    messageApi.error("Failed to update Product location.");
                  }
                } else {
                  // ถ้าไม่มีข้อมูล ให้ทำการ Create ใหม่
                  const productLocationCreateRes =
                    await CreateProductLocation(productLocationPayload);

                  if (productLocationCreateRes.status === 201) {
                    messageApi.success(
                      "Product location created successfully!"
                    );
                  } else {
                    messageApi.error("Failed to create Product location.");
                  }
                }

              }
              await fetchLocations();
              setCurrentShelf(updatedLocation.Shelf ?? null);
            } else {
              if (Number(values.LocationStatusID) === 2 || Number(values.LocationStatusID) === 3) {
                const res = await UpdateLocationById(
                  selectedCell.location.ID.toString(),
                  updatedLocation
                );
                if (res.status === 200) {
                  messageApi.success("Location updated successfully!");
                };
                const productLocationRes2 =
                  await GetProductLocationByLocationId(
                    selectedCell.location.ID.toString()
                  );
                if (
                  productLocationRes2.status === 200 &&
                  productLocationRes2.data
                ) {
                  // ถ้ามีข้อมูลอยู่แล้ว ให้ทำการ delete
                  const productLocationUpdateRes =
                    await DeleteProductLocationByLocationId(
                      selectedCell.location.ID.toString()
                    );
                  if (productLocationUpdateRes.status === 200) {
                    messageApi.success(
                      "Product location deleted successfully!"
                    );
                  }
                }
                await fetchLocations();
                setCurrentShelf(updatedLocation.Shelf ?? null);
              } else {
                messageApi.error("Failed to update location.");
              }
            }

            setIsModalOpen(false);
            form.resetFields();
          } catch (error) {
            messageApi.error("An error occurred during update.");
            console.error("Update Error: ", error);
          }
        } else {
          messageApi.error("No valid location selected for update.");
        }
      },
    });
  };


  const filteredLocations = locations.filter(
    (location) => location.Shelf === currentShelf
  );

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

  const handleCellClick = async (block: number, zone: number) => {
    const location = grid[block][zone];
    const b = block + 1;
    const z = zone + 1;
    setValueLocation({ block: b, zone: z });
    if (location && location.ID) {
      // ตรวจสอบว่า location และ location.ID ไม่เป็น undefined หรือ null
      setSelectedCell({ block, zone, location });
      setModalType("edit");

      // ดึงข้อมูล ProductLocation ที่เกี่ยวข้องกับ LocationID
      try {
        const productLocationRes = await GetProductLocationByLocationId(
          location.ID.toString()
        );

        if (productLocationRes.status === 200 && productLocationRes.data) {
          const productLocation = productLocationRes.data;

          // กำหนดค่าลงในฟอร์ม
          form.setFieldsValue({
            ProductID: productLocation.ProductID, // แสดงชื่อสินค้า
            Quantity: productLocation.Quantity, // แสดงจำนวนสินค้า
            LocationStatusID: location.LocationStatusID,
          });
          setIsProductAndQuantityDisabled(false);
        } else {
          // กรณีไม่พบข้อมูล ProductLocation
          form.setFieldsValue({
            ProductID: undefined, // หากไม่มีข้อมูลให้รีเซ็ตค่า
            Quantity: undefined, // รีเซ็ตค่าเป็น 0
            LocationStatusID: location.LocationStatusID,
          });
          setIsProductAndQuantityDisabled(true);
        }
      } catch (error) {
        console.error("Error fetching ProductLocation:", error);
      }
    } else {
      setSelectedCell({ block, zone });
      setModalType("add");
      setIsProductAndQuantityDisabled(false);
      form.resetFields(); // รีเซ็ตค่าเมื่อยังไม่มี location
    }
    setIsModalOpen(true);
  };

  const handleDeleteLocation = async () => {
    if (selectedCell?.location) {
      const locationID = selectedCell.location.ID || 0;
      Modal.confirm({
        title: "Are you sure you want to delete this location?",
        content: "This action cannot be undone.",
        okText: "Yes, Delete",
        okType: "danger",
        cancelText: "Cancel",
        onOk: async () => {
          try {
            const res = await DeleteLocationById(locationID.toString());
            if (res.status === 200) {
              messageApi.success("Location deleted successfully!");
              // Refresh locations
              await fetchLocations();
              setIsModalOpen(false);
            } else {
              messageApi.error("Failed to delete location");
            }
          } catch (error) {
            messageApi.error("An error occurred while deleting the location");
          }
        },
      });
    } else {
      messageApi.warning("No location selected for deletion");
    }
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
    fetchLocations();
    getLocationStatus();
    getZone();
    getProduct();
    getWarehouse();
  }, [warehouseID]);

  return (
    <div className="front-1">
      {contextHolder}
      {loading ? (
        <div className="loading-overlay">
          <img src={load} alt="Loading..." />
        </div>
      ) : (
        <div style={{ padding: "0px", background: "" }}>
          <div style={{ background: "rgba(16, 81, 95, 0.8)" }}>
            <Link to="/DashboardLocation" className="custom-link">
              BACK
            </Link>
            <Title
              level={3}
              style={{ textAlign: "center", margin: "0px", color: "white" }}
              className="front-2"
            >
              {(() => {
                const warehouseData = warehouse.find(
                  (w) => w.ID === Number(warehouseID)
                );
                return warehouseData
                  ? `${warehouseData.warehouse_name} - Shelf ${currentShelf}`
                  : `Warehouse ID: ${warehouseID} - Shelf ${currentShelf}`;
              })()}
            </Title>
          </div>
          <div
            style={{
              marginBottom: "10px",
              background: "rgba(16, 81, 95, 0.8)",
            }}
          >
            {shelves.map((shelf) => (
              <Button
                className="btn-2"
                key={shelf}
                type="primary"
                onClick={() => setCurrentShelf(shelf)}
                disabled={currentShelf === shelf}
                style={{
                  borderTopRightRadius: "8px",
                  borderTopLeftRadius: "8px",
                }}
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
            <div><img src={zoneImge} style={{ marginLeft: "15px", width: "40px" }} /></div>
            {Array.from({ length: maxZones }).map((_, zoneIndex) => {
              const zoneData = zone.find((z) => z.ID === zoneIndex + 1); // หาชื่อโซนที่ตรง
              return (
                <div
                  key={`zone-header-${zoneIndex}`}
                  style={{
                    textAlign: "center",
                    paddingTop: "10px",
                    backgroundColor: "rgba(16, 81, 95, 0.85)",
                    borderRadius: "4px",
                    color: "white",
                  }}
                  className="front-2"
                >
                  Zone :{" "}
                  {zoneData ? zoneData.ZoneName : `Zone ${zoneIndex + 1}`}{" "}
                  {/* แสดงชื่อโซน */}
                </div>
              );
            })}
            {grid.map((row, block) => (
              <React.Fragment key={`block-row-${block}`}>
                <div
                  style={{
                    textAlign: "center",
                    color: "white",
                    padding: "10px",
                    margin: "1px",
                    backgroundColor: "rgba(16, 81, 95, 0.85)",
                    borderRadius: "4px",
                  }}
                  className="front-2"
                >
                  Block {block + 1}
                </div>
                {row.map((location, zone) => (
                  <div
                    key={`cell-${block}-${zone}`}
                    onClick={() => handleCellClick(block, zone)}
                    style={{
                      borderRadius: "4px",
                      margin: "2px",
                      width: "250px",
                      height: "120px",
                      textAlign: "left",
                      display: "flex",
                      flexDirection: "column",
                      backgroundColor: location
                        ? location.LocationStatusID === 1
                          ? "#ffebcc" // สีส้ม
                          : location.LocationStatusID === 2
                            ? "#ffcccc" // สีแดง
                            : location.LocationStatusID === 3
                              ? "#ccffcc" // สีเขียว
                              : "#e6f7ff" // สีเริ่มต้น
                        : "#fff",
                      cursor: "pointer",
                      transition: "background-color 0.3s, transform 0.2s",
                    }}
                  >
                    {location ? (
                      <>
                        <div
                          className="font-4"
                          style={{
                            fontSize: "18px",
                            color: "#FFF",
                            background: "#283747",
                            borderRadius: "4px",
                            padding: "5px",
                          }}
                        >
                          Location: {location.ID}
                        </div>
                        <div
                          className="font-4"
                          style={{
                            color: "black",
                            fontSize: "14px",
                            display: "flex",
                            paddingBottom: "1px",
                            paddingLeft: "10px",
                            paddingTop: "5px",
                          }}
                        >
                          <PackageSearch
                            style={{
                              paddingRight: "5px",
                              color: "rgb(30, 64, 175)",
                            }}
                          />
                          Product:{" "}
                          {location.ProductLocation &&
                            location.ProductLocation.length > 0 &&
                            location.ProductLocation[0].Product &&
                            location.ProductLocation[0].Product.ProductName
                            ? location.ProductLocation[0].Product.ProductName
                            : "None"}
                        </div>
                        <div
                          className="font-4"
                          style={{
                            color: "black",
                            fontSize: "14px",
                            display: "flex",
                            paddingBottom: "1px",
                            paddingLeft: "10px",
                          }}
                        >
                          <List
                            style={{
                              paddingRight: "5px",
                              color: "rgb(30, 64, 175)",
                            }}
                          />
                          Quantity :{" "}
                          {location.ProductLocation &&
                            location.ProductLocation.length > 0
                            ? location.ProductLocation[0].Quantity
                            : 0}
                        </div>
                        <div
                          className="font-4"
                          style={{
                            color: "black",
                            fontSize: "14px",
                            display: "flex",
                            paddingBottom: "1px",
                            paddingLeft: "10px",
                          }}
                        >
                          <Badge
                            style={{
                              paddingRight: "5px",
                              color: "rgb(30, 64, 175)",
                            }}
                          />
                          Status :{" "}
                          {locationstatus.find(
                            (status) => status.ID === location.LocationStatusID
                          )?.StatusName || "Unknown"}
                        </div>
                      </>
                    ) : (
                      <div className="font-4" style={{ padding: "10px" }}>Empty</div>
                    )}
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      <Modal
        title={
          modalType === "add"
            ? `Add Location - Zone: ${zone.find((zone) => zone.ID === valueLocation?.zone)
              ?.ZoneName || "Unknown"
            } | Block: ${valueLocation?.block} | Shelf: ${currentShelf}`
            : `Edit Location - Zone: ${zone.find((zone) => zone.ID === valueLocation?.zone)
              ?.ZoneName || "Unknown"
            } | Block: ${valueLocation?.block} | Shelf: ${currentShelf}`
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={
          modalType === "edit"
            ? [
              <Button key="delete" danger onClick={handleDeleteLocation} style={{ borderRadius: "8px" }} className="btn-1" >
                Delete
              </Button>,
              <Button key="cancel" onClick={() => setIsModalOpen(false)} style={{ borderRadius: "8px" }} className="btn-3">
                Cancel
              </Button>,
              <Button
                key="submit"
                type="primary"
                onClick={() => form.submit()}
                style={{ borderRadius: "8px" }}
                className="btn-2"
              >
                Save Edit
              </Button>,
            ]
            : [
              <Button key="cancel" onClick={() => setIsModalOpen(false)} style={{ borderRadius: "8px" }} className="btn-3" >
                Cancel
              </Button>,
              <Button
                key="submit"
                type="primary"
                onClick={() => form.submit()}
                style={{ borderRadius: "8px" }}
                className="btn-2"
              >
                Add Location
              </Button>,
            ]
        }
      >
        <Form
          form={form}
          onValuesChange={handleFormChange}
          className="location-card"
          onFinish={
            modalType === "edit" ? handleUpdateLocation : handleSaveLocation
          }
          initialValues={{
            LocationStatusID: undefined,
            ProductID: undefined,
            Quantity: undefined,
          }}
        >
          <Form.Item
            name="LocationStatusID"
            label="Status"
            rules={[{ required: true, message: "Please select a status" }]}
          >
            <Select allowClear placeholder="Select status" id={"LocationStatusID"}>
              {locationstatus.map((item) => (
                <Option value={item.ID} key={item.ID}>
                  {item.StatusName}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="ProductID"
            label="Product"
            rules={[
              {
                required: !isProductAndQuantityDisabled,
                message: "Please select a product",
              },
            ]}
          >
            <Select
              allowClear
              placeholder="Select product"
              disabled={isProductAndQuantityDisabled}
              id = {"ProductID"}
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
                message: "Please enter quantity",
              },
            ]}
          >
            <InputNumber
              disabled={isProductAndQuantityDisabled}
              style={{ width: "100%" }}
              id={"Quantity"}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TableLocation;
