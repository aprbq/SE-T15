import React, { useEffect, useState } from "react";
import { Button, message, Input, Table, Space, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import { SearchOutlined, EditTwoTone, DeleteTwoTone } from "@ant-design/icons";
import { SupplierInterface } from "../../interfaces/InterfaceFull";
import { GetAllSupplier, DeleteSupplierById } from "../../services/https/index";
import { ArrowUpFromLine } from 'lucide-react';
import load from "../../../src/assets/loading.gif";
import banner2 from "../../../src/assets/banner_supplier.jpeg";

import "./supplier.css";

const Supplier: React.FC = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState<SupplierInterface[]>([]);
  const [filteredSupplier, setFilteredSupplier] = useState<SupplierInterface[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [loading, setLoading] = useState(false);

  // Fetch suppliers
  const getSupplier = async () => {
    try {
      let res = await GetAllSupplier();
      if (res.status === 200) {
        setSupplier(res.data);
        setFilteredSupplier(res.data); // Initialize filtered list
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("Failed to load suppliers.");
    }
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
    getSupplier();
  }, []);

  // Handle search
  const handleSearch = () => {
    const filtered = supplier.filter((item) =>
      (item.ID?.toString() || "").includes(searchTerm) ||
      item.SupplierName?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSupplier(filtered);
  };

  // Handle delete
  const handleDelete = (id: string) => {
    Modal.confirm({
      title: "Are you sure you want to delete this supplier?",
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          const res = await DeleteSupplierById(id);
          if (res.status === 200) {
            messageApi.success("Supplier deleted successfully.");
            getSupplier(); // Refresh the supplier list
          } else {
            messageApi.error(res.data.error);
          }
        } catch (error) {
          messageApi.error("Failed to delete supplier.");
        }
      },
    });
  };

  const columns = [
    {
      title: "Supplier ID",
      dataIndex: "ID",
      key: "supplier_id",
    },
    {
      title: "Supplier Name",
      dataIndex: "SupplierName",
      key: "product_name",
    },
    {
      title: "Contact Name",
      dataIndex: "ContactName",
      key: "quantity",
    },
    {
      title: "Supplier Address",
      dataIndex: "SupplierAddress",
      key: "warehouse_id",
    },
    {
      title: "Supplier Tel",
      dataIndex: "SupplierTel",
      key: "block",
    },
    {
      title: "Supplier Email",
      dataIndex: "SupplierEmail",
      key: "zone",
    },
    {
      title: "Action",
      key: "action",
      width: 140,
      render: (record: SupplierInterface) => (
        <Space size="middle">
          <Button onClick={() => navigate(`/SupplierEdit/${record.ID}`)}>
            <EditTwoTone twoToneColor="#10515F" />
          </Button>
          <Button onClick={() => handleDelete(record.ID?.toString() || "")}>
            <DeleteTwoTone twoToneColor="#FF7236" />
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      {contextHolder}
      {loading ? (
        <div className="loading-overlay">
          <img src={load} alt="Loading..." />
        </div>
      ) : (
        <div>
          <div style={{ padding: "20px", height: "200px",backgroundImage: `url(${banner2})` }} className="banner-2">
            <h1>SUPPLIER</h1>
          </div>
          <div style={{ width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "0 20px",
              }}
            >
              <div>
                <Input
                  placeholder="Search by ID or Name"
                  value={searchTerm}
                  onPressEnter={handleSearch}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: "300px",
                    marginBottom: "20px",
                    zIndex: "1",
                    borderRadius: "6px",
                    background: "#e0e0e0",
                  }}
                />
                <Button
                  type="primary"
                  onClick={handleSearch}
                  icon={<SearchOutlined />}
                  style={{
                    marginTop: "20px",
                    marginLeft: "5px",
                    zIndex: "1",
                    borderRadius: "6px",
                  }}
                  className="btn-2"
                >
                  Search
                </Button>
              </div>
              <div>
                <Button
                  type="primary"
                  style={{
                    marginTop: "20px",
                    marginRight: "10px",
                    borderRadius: "6px",
                  }}
                  className="btn-2"
                  onClick={() => navigate(`/SupplierCreate`)}
                >
                  Create
                  <ArrowUpFromLine size={16} />
                </Button>
              </div>
            </div>
            <div style={{ paddingLeft: "10px",paddingRight: "10px" }}>
              <Table
                columns={columns}
                dataSource={filteredSupplier}
                className="table-2-mind"
                rowKey="ID"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Supplier;
