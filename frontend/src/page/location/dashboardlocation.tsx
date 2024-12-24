import React, { useState, useEffect } from "react";
import { Row, Col, message } from "antd";
import { useNavigate } from "react-router-dom";
import {
  LocationInterface,
  WarehousesInterface,
  LocationStatusInterface,
} from "../../interfaces/InterfaceFull";
import {
  GetAllLocation,
  GetAllWarehouses,
  GetAllLocationStatus,
} from "../../services/https/index";
import pichome from "../../assets/home_icon.png";
import "./location.css";

const DashboardLocation: React.FC = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [locations, setLocations] = useState<LocationInterface[]>([]);
  const [warehouses, setWarehouses] = useState<WarehousesInterface[]>([]);
  const [locationstatus, setLocationStatus] = useState<LocationStatusInterface[]>([]);
  const navigate = useNavigate();

  const getLocation = async () => {
    let res = await GetAllLocation();
    if (res.status === 200) {
      setLocations(res.data);
    } else {
      setLocations([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const getWarehouses = async () => {
    let res = await GetAllWarehouses();
    if (res.status === 200) {
      setWarehouses(res.data);
    } else {
      setWarehouses([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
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

  const getUsedHeightPercentage = (used: number, total: number, broken: number): string => {
    const percentage = ((used + broken) / total) * 100;
    return `${percentage}%`;
  };

  const getColorBasedOnUsage = (used: number, total: number, broken: number): string => {
    const percentage = ((used + broken) / total) * 100;
    if (percentage >= 100) {
      return "#ff4d4f"; // Red for 100%
    } else if (percentage >= 75) {
      return "#fa8c16"; // Orange for 75%
    } else if (percentage >= 50) {
      return "#ffec3d"; // Yellow for 50%
    }
    return "#52c41a"; // Green for below 50%
  };

  useEffect(() => {
    getLocation();
    getWarehouses();
    getLocationStatus();
  }, []);

  return (
    <div style={{ margin: "0", padding: "0", backgroundColor: "#f5f5f5" }}>
      {contextHolder}
      <div style={{ padding: "20px" }} className="banner">
        <h1>Locations</h1>
      </div>
      <div style={{ padding: "20px" }}>
        <Row gutter={[16, 16]}>
          {warehouses.map((warehouse) => {
            const totalSpaces = locations.filter((location) => location.WarehousesID === warehouse.ID).length;
            const usedSpaces = locations.filter((location) => location.WarehousesID === warehouse.ID && location.LocationStatusID === 1).length;
            const brokenSpaces = locations.filter((location) => location.WarehousesID === warehouse.ID && location.LocationStatusID === 2).length;
            const freeSpaces = locations.filter((location) => location.WarehousesID === warehouse.ID && location.LocationStatusID === 3).length
            
            console.log("totalSpaces", totalSpaces)
            console.log("usedSpaces", usedSpaces)
            console.log("brokenSpaces", brokenSpaces)
            console.log("freeSpaces", freeSpaces)
            return (
              <Col key={warehouse.ID} xs={24} sm={12} md={8} lg={6}>
                <div
                  className="card-1"
                  style={{
                    padding: "15px",
                  }}
                  onClick={() => navigate(`/TableLocation/${warehouse.ID}`)}
                >
                  {/* House Body */}
                  <div
                    style={{
                      backgroundColor: "white",
                      width: "200px",
                      height: "180px",
                      position: "relative",
                      overflow: "hidden",
                      margin: "0 auto 20px",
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
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        width: "100%",
                        height: getUsedHeightPercentage(usedSpaces, totalSpaces, brokenSpaces),
                        backgroundColor: getColorBasedOnUsage(
                          usedSpaces,
                          totalSpaces,
                          brokenSpaces
                        ),
                        transition: "height 0.3s ease",
                        zIndex: 1,
                      }}
                    ></div>
                  </div>

                  {/* Warehouse Info */}
                  <div style={{ textAlign: "center" }}>
                    <h3>Warehouse ID: {warehouse.ID}</h3>
                  </div>
                  <div style={{ textAlign: "left", paddingLeft: "10px" }}>
                    <h3>Space Totals: {totalSpaces}</h3>
                    <h3>Space Used: {usedSpaces}</h3>
                    <h3>Space Broken: {brokenSpaces}</h3>
                    <h3>Space Free: {freeSpaces}</h3>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>
      </div>
    </div>
  );
};

export default DashboardLocation;
