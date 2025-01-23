import React, { useState, useEffect } from "react";
import { Row, Col, message, Input, Modal, Table,Button } from "antd";
import { House  } from "lucide-react";
import { SearchOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import load from "../../../src/assets/loading.gif";
import banner from "../../../src/assets/banner_location.jpg"
import {
  LocationInterface,
  WarehousesInterface,
  ProductLocationInterface,
  ProductInterface,
  ZoneInterface,
} from "../../interfaces/InterfaceFull";
import {
  GetAllLocation,
  GetWarehouses,
  GetAllProductLocation,
  GetAllZone,
} from "../../services/https/index";
import pichome from "../../assets/home_icon.png";
import "./location.css";

const DashboardLocation: React.FC = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [zone, setZone] = useState<ZoneInterface[]>([]);
  const [locations, setLocations] = useState<LocationInterface[]>([]);
  const [productlocation, setProductLocation] = useState<ProductLocationInterface[]>([]);
  const [warehouses, setWarehouses] = useState<WarehousesInterface[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [filteredProductLocations, setFilteredProductLocations] = useState<ProductLocationInterface[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const navigate = useNavigate();

  const getLocation = async () => {
    try {
      let res = await GetAllLocation();
      if (res.status === 200) {
        setLocations(res.data);
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("Failed to load locations.");
    }
  };

  const getZone = async () => {
    try {
      let res = await GetAllZone();
      if (res.status === 200) {
        setZone(res.data);
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("Failed to load zone.");
    }
  };

  const getProductLocation = async () => {
    try {
      let res = await GetAllProductLocation();
      if (res.status === 200) {
        setProductLocation(res.data);
        setFilteredProductLocations(res.data); // Initially set all product locations as filtered
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("Failed to load locations.");
    }
  };

  const getWarehouses = async () => {
    try {
      let res = await GetWarehouses();
      if (res.status === 200) {
        setWarehouses(res.data);
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("Failed to load warehouses.");
    }
  };

  const getUsedHeightPercentage = (used: number, total: number, broken: number): string => {
    const percentage = ((used + broken) / total) * 100 || 0;
    return `${Math.min(percentage, 100)}%`;
  };

  const getColorBasedOnUsage = (used: number, total: number, broken: number): string => {
    const percentage = ((used + broken) / total) * 100 || 0;
    if (percentage >= 100) {
      return "#ff4d4f"; // Red for 100%
    } else if (percentage >= 75) {
      return "#fa8c16"; // Orange for 75%
    } else if (percentage >= 50) {
      return "#ffec3d"; // Yellow for 50%
    }
    return "#52c41a"; // Green for below 50%
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
  
    if (value) {
      const filtered = productlocation.filter((product) =>
        (product.ProductID?.toString() || "").includes(value) // ใช้ default value ถ้า undefined
      );
      setFilteredProductLocations(filtered);
    } else {
      setFilteredProductLocations(productlocation); // Reset the filter when input is cleared
    }
  };

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await Promise.all([getLocation(), getWarehouses()]);
      setLoading(false);
    };
    getProductLocation();
    getZone();
    fetchData();
  }, []);

  const columns = [
    {
      title: 'Product ID',
      dataIndex: 'ProductID',
      key: 'product_id',
    },
    {
      title: "Product Name",
      dataIndex: "Product",
      key: "product_name",
      render: (item: ProductInterface) => Object.values(item.ProductName ?? "none"),
    },
    {
      title: 'Quantity',
      dataIndex: 'Quantity',
      key: 'quantity',
    },
    {
      title: "Warehouses Name",
      dataIndex: "Location",
      key: "warehouse_id",
      render: (item: LocationInterface) =>{    
        const warehouse_name = warehouses.find((w) => w.ID === item.WarehousesID)?.warehouse_name;
        return warehouse_name || "Unknown Warehouses Name";
      }
    },
    {
      title: "Zone",
      dataIndex: "Location",
      key: "zone",
      render: (item: LocationInterface) => {
        const zoneName = zone.find((z) => z.ID === item.ZoneID)?.ZoneName;
        return zoneName || "Unknown Zone";
      },
    },
    {
      title: "Block",
      dataIndex: "Location",
      key: "block",
      render: (item: LocationInterface) => item.Block ?? "none",
    },
    {
      title: "Shelf",
      dataIndex: "Location",
      key: "Shelf",
      render: (item: LocationInterface) => item.Shelf ?? "none",
    },
    {
    },
  ];

  return (
    <div style={{ margin: "0", padding: "0", backgroundColor: "#f5f5f5" }} className="front-1">
      {contextHolder}
      {loading ? (
        <div className="loading-overlay">
          <img src={load} alt="Loading..." />
        </div>
      ) : (
        <div style={{ padding: "20px", height: "200px",backgroundImage: `url(${banner})`}} className="banner" >
          <h1>LOCATIONS</h1>
          <Input
            className="front-1"
            placeholder="Search Product by ProductID"
            value={searchTerm}
            onChange={handleSearch}
            onPressEnter={showModal}
            style={{ width: "300px", marginBottom: "20px",zIndex:"1",borderRadius:"6px",background:"#e0e0e0"}}
          />
          <Button
            type="primary"
            htmlType="submit"
            onClick={showModal}
            icon={<SearchOutlined />}
            style={{ marginTop: "20px",marginLeft:"5px",zIndex:"1",borderRadius:"6px" }}
            className="btn-2"
          >
            Search
          </Button>
        </div>
      )}
      {!loading && (
        <div style={{ padding: "20px" }} className="front-1">
          <Row gutter={[16, 16]}>
            {warehouses.map((warehouse) => {
              const totalSpaces = locations.filter((location) => location.WarehousesID === warehouse.ID).length;
              const usedSpaces = locations.filter((location) => location.WarehousesID === warehouse.ID && location.LocationStatusID === 1).length;
              const brokenSpaces = locations.filter((location) => location.WarehousesID === warehouse.ID && location.LocationStatusID === 2).length;
              const freeSpaces = totalSpaces - usedSpaces - brokenSpaces;

              return (
                <Col key={warehouse.ID} xs={24} sm={12} md={8} lg={6}>
                  <div
                    className="card-1"
                    style={{ padding: "15px",background:"rgba(16, 81, 95, 0.7)" }}
                    onClick={() => navigate(`/TableLocation/${warehouse.ID}`)}
                  >
                    <div
                      style={{
                        backgroundColor: "white",
                        width: "200px",
                        height: "180px",
                        position: "relative",
                        overflow: "hidden",
                        margin: "0 auto 20px",
                        borderRadius: "12px",
                      }}
                    >
                      <img
                        src={pichome}
                        alt="Warehouse"
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "100%",
                          zIndex: 2,
                          borderRadius: "12px",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          width: "100%",
                          height: getUsedHeightPercentage(usedSpaces, totalSpaces, brokenSpaces),
                          backgroundColor: getColorBasedOnUsage(usedSpaces, totalSpaces, brokenSpaces),
                          transition: "height 0.3s ease",
                          borderRadius: "12px",
                          zIndex: 1,
                        }}
                      ></div>
                    </div>

                    <div style={{textAlign: "center",justifyContent:"center",fontSize:"18px",backgroundColor:"#212f3c",borderRadius:"8px",width:"200px",margin: "0 auto",marginBottom:"5px",color:"#fff" }}className="font-3">
                      <h3 style={{display:"flex",paddingLeft:"40px"}}><House style={{paddingRight:"5px"}}/>{warehouse.warehouse_name}</h3>
                    </div>
                    <div style={{ display: "flex",alignItems: "center",justifyContent:"space-between",fontSize:"12px",paddingRight:"30px",paddingLeft:"30px",backgroundColor:"#d7dbdd",borderRadius:"8px",padding:"10px",width:"200px",margin: "0 auto" }} className="font-3">
                      <div>
                        <h1 >Space Totals: {totalSpaces}</h1>
                        <h1 >Space Use: {usedSpaces}</h1>
                      </div>
                      <div >
                        <h1>Space Broken: {brokenSpaces}</h1>
                        <h1>Space Free: {freeSpaces}</h1>
                      </div>
                    </div>
                    </div>
                </Col>
              );
            })}
          </Row>
        </div>
      )}

      <Modal
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={1000}
      > <h1 className="font-3" style={{fontSize:"18px"}}>Product Locations</h1>
        <Table 
          columns={columns} 
          dataSource={filteredProductLocations}
          className="table-2-mind"
          rowKey="id" 
        />
      </Modal>
    </div>
  );
};

export default DashboardLocation;
