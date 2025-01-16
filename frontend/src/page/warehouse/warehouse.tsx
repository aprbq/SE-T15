import { useEffect, useMemo, useState } from 'react';
import { Layout, Typography, Input, Button, Card, Space, Row, Col, Tag,Table, message, Popconfirm} from 'antd';
import { SearchOutlined, DeleteTwoTone, EditTwoTone, PlusOutlined} from '@ant-design/icons';
import w1 from "../../assets/w1.png";
import { WarehousesInterface } from '../../interfaces/InterfaceFull';
import type { ColumnsType } from 'antd/es/table';
import { DeleteWarehousesById, GetWarehouses } from '../../services/https';
import { Link, useNavigate } from "react-router-dom";
import {  Warehouse } from 'lucide-react';
const { Header, Content } = Layout;
const { Title, Text } = Typography;
import { CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined, ContainerOutlined } from '@ant-design/icons';

function PageWarehouse() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [warehouses, setWarehouses] = useState<WarehousesInterface[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const deleteWarehouseById = async (id: string) => {
    let res = await DeleteWarehousesById(id);
    if (res.status == 200) {
      messageApi.open({
        type: "success",
        content: res.data.message,
      });
      await getWarehouses();
    } else {
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };
  
  const getWarehouses = async () => {
    let res = await GetWarehouses();
   
    if (res.status == 200) {
      setWarehouses(res.data);
    } else {
      setWarehouses([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };
  useEffect(() => {
    getWarehouses();
  }, []);

  // Filtered Warehouses
  const filteredWarehouses = useMemo(() => {
    const lowercaseQuery = searchQuery.toLowerCase().trim();
  
    if (!lowercaseQuery) return warehouses;
  
    return warehouses.filter((warehouse) => {
      const searchableFields = [
        warehouse.ID?.toString() || '',
        warehouse.warehouse_name?.toLowerCase() || '',
        warehouse.capacity?.toString() || ''
      ];
      
      return searchableFields.some(field => field.includes(lowercaseQuery));
    });
  }, [warehouses, searchQuery]);


  const handleSearch = (value: string) => {
    setSearchQuery(value);
  };

  const columns: ColumnsType<WarehousesInterface> = [
    { 
      title: 'ID',
      dataIndex: 'ID',
      key: 'id',
      width: 80,
      sorter: (a, b) => {
        if (a.ID === undefined) return 1;
        if (b.ID === undefined) return -1;
        return a.ID - b.ID;
      },
    },      
    {
      title: 'Warehouse Name',
      dataIndex: 'warehouse_name',  
      key: 'WarehouseName',
      // ...
      sorter: (a, b) => {
        if (!a.WarehouseName || !b.WarehouseName) {  
          return 0;
        }
        return a.WarehouseName.localeCompare(b.WarehouseName);  
      },
    },  
    {
      title: 'Type',
      key: 'warehouse_type',
      render: (record) => {
        const type = record?.warehouse_type?.warehouse_type;
        let color = 'black';
    
        if (type === 'Cold Storage') {
          color = 'blue';
        } else if (type === 'Dry Storage') {
          color = 'green';
        } else if (type === 'Hazardous Storage') {
          color = 'red';
        } else if (type === 'Bulk Storage') {
          color = 'orange';
        }
    
        return (
          <Tag bordered={false} color={color}>
           {type}
          </Tag>
        );
      },
    
       // เพิ่มฟิลเตอร์
       filters: [
        { text: 'Cold Storage', value: 'Cold Storage' },
        { text: 'Dry Storage', value: 'Dry Storage' },
        { text: 'Hazardous Storage', value: 'Hazardous Storage' },
        { text: 'Bulk Storage', value: 'Bulk Storage' },
      ],
      // กรองข้อมูลตามสถานะที่เลือก
      onFilter: (value, record) => record?.warehouse_type?.warehouse_type.indexOf(value) === 0,
    },    
    {
      title: 'Capacity (m³)',
      dataIndex: 'capacity',
      key: 'capacity',
      sorter: (a, b) => (a.Capacity || 0) - (b.Capacity || 0),
      render: (capacity) => (
        <span >
          {capacity} m³
        </span>
      ),
    },
    {
      title: 'Status',
      key: 'warehouse_status',
      width: 150,
      render: (record) => {
        const status = record?.warehouse_status?.warehouse_status;
        let color = 'black';
        let icon = <ContainerOutlined />; 
    
        if (status === 'Available') {
          color = 'green'; // สีเขียว
          icon = <CheckCircleOutlined style={{ color }} />;
        } else if (status === 'Full') {
          color = 'red'; // สีแดง
          icon = <CloseCircleOutlined style={{ color }} />;
        } else if (status === 'Nearly Full') {
          color = 'orange'; // สีส้ม
          icon = <ExclamationCircleOutlined style={{ color }} />;
        } else if (status === 'Empty') {
          color = 'blue'; // สีน้ำเงิน
          icon = <ContainerOutlined style={{ color }} />;
        }
    
        return (
          <Tag bordered={false} color={color}>
           {icon} {status}
          </Tag>
        );
      },
       // เพิ่มฟิลเตอร์
       filters: [
        { text: 'Available', value: 'Available' },
        { text: 'Full', value: 'Full' },
        { text: 'Nearly Full', value: 'Nearly Full' },
        { text: 'Empty', value: 'Empty' },
      ],
      // กรองข้อมูลตามสถานะที่เลือก
      onFilter: (value, record) => record?.warehouse_status?.warehouse_status.indexOf(value) === 0,
    },
    {
      title: 'Address',
      key: 'address',
      render: (record) => (
        <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {record.address}, {record?.province?.province}, {record.zipcode}
        </div>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 140,
      render: (record) => (
        <Space size="middle">
          <Button onClick={() => navigate(`/warehouse/edit/${record.ID}`)}>
            <EditTwoTone twoToneColor="#FF7F50" />
          </Button>
          <Popconfirm
            title="Delete Warehouse"
            description="Are you sure you want to delete this warehouse?"
            onConfirm={() => deleteWarehouseById(record.ID)}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ 
              style: { 
                backgroundColor: '#f5222d',
                borderColor: '#f5222d'
              } 
            }}
          >
            <Button>
              <DeleteTwoTone twoToneColor="#f5222d" />
            </Button>
          </Popconfirm>
        </Space>
      )
    },
  ];

  return (
    <div>
      <Layout style={{ minHeight: '100vh', background: '#FFFFFF' }}>
        {contextHolder}
        <Header 
          style={{ 
            background: `url(${w1}) no-repeat center center`,
            backgroundSize: 'cover', 
            margin: 0, 
            padding: 0, 
            width: '99vw', 
            height: '40vh', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ 
            textAlign: 'center', 
            color: 'white', 
            maxWidth: '800px', 
            padding: '0 24px' 
          }}>
      <Row gutter={[16, 16]} align="middle" justify="center">
        <Col span={24}>
          <Warehouse className="w-[70px] h-[70px] text-white mb-4 mx-auto"/>
          <Title 
            level={1} 
            style={{ 
              color: 'white', 
              marginBottom: '16px',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            WAREHOUSE MANAGEMENT
          </Title>
          
          <Text 
            style={{ 
              color: 'rgba(255,255,255,0.85)', 
              fontSize: '16px',
              display: 'block',
              marginBottom: '24px' 
            }}
          >
            Add, remove, edit, and improve your warehouses
          </Text>
                <Space.Compact style={{ width: '100%', maxWidth: '600px' }}>
                  <Input.Search
                    placeholder="Search warehouses..."
                    enterButton={
                      <Button 
                        type="primary" 
                        icon={<SearchOutlined />}
                        style={{ 
                          backgroundColor: '#10515F', 
                          borderColor: '#10515F' 
                        }}
                      >
                        Search
                      </Button>
                    }
                    size="large"
                    onSearch={handleSearch}
                    onChange={(e) => handleSearch(e.target.value)}
                    style={{ borderRadius: '4px' }}
                  />
                </Space.Compact>
              </Col>
            </Row>
          </div>
          
        </Header>
        <Content style={{ padding: '24px 50px' }}> 
          <Link to="/warehouse/create">
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              style={{ 
                background: '#fa541c', 
                borderRadius: '4px',
                width: '230px',
                height: '50px',
                marginTop: '-50px',
                marginBottom: '20px',
              }}
            >
              New Warehouse
            </Button>
          </div>
          </Link>
            <Card>
              <Table
                columns={columns}
                dataSource={filteredWarehouses}
                pagination={{ pageSize: 10 }}
                rowKey="ID"
                style={{background: '#FFFFFF'}}
              />
            </Card>
        </Content>
      </Layout>
    </div>
  );
}

export default PageWarehouse;