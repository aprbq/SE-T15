import { Layout, Typography, Input, Button, Card, Space, Row, Col,Table, message} from 'antd';
import { SearchOutlined, DatabaseOutlined, DeleteTwoTone, PlusOutlined, EditTwoTone} from '@ant-design/icons';
import w1 from "../../assets/w1.png";
import { InventoryCountsInterface } from '../../interfaces/InterfaceFull';
import type { ColumnsType } from 'antd/es/table';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { DeleteCountsById, GetCounts } from '../../services/https';
const { Header, Content } = Layout;
const { Title, Text } = Typography;


function PageCount() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [count, setcounts] = useState<InventoryCountsInterface[]>([]);
  

  const deleteCountById = async (id: string) => {
    let res = await DeleteCountsById(id);
    if (res.status == 200) {
      messageApi.open({
        type: "success",
        content: res.data.message,
      });
      await getCounts();
    } else {
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const getCounts = async () => {
    let res = await GetCounts();
   
    if (res.status == 200) {
      setcounts(res.data);
    } else {
      setcounts([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };
  useEffect(() => {
    getCounts();
  }, []);

  const columns: ColumnsType<InventoryCountsInterface> = [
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
      title: 'Product',
      key: 'ProductName',
      render: (record) => <>{record?.ProductName?.ProductName}</>,
    },  
    {
      title: "Warehouse",
      key: "warehouse_name",
      render: (record) => <>{record?.warehouse_name?.warehouse_name}</>,
    },
    {
      title: "Quantity",
      dataIndex: "counted_quantity",
      key: "counted_quantity",
    },
    {
      title: "Remark",
      dataIndex: "remark",
      key: "remark",
    },
    {
      title: 'Action',
      key: 'action',
      width: 140,
      render: (record) => (
        
        <Space size="middle">
          <Button onClick={() => navigate(`/count/edit/${record.ID}`)}>
            <EditTwoTone twoToneColor="#10515F" /></Button>
          <Button onClick={() => deleteCountById(record.ID)}>
            <DeleteTwoTone twoToneColor="#FF7236" />
          </Button>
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
          backgroundSize: 'cover', // ให้ภาพครอบคลุมพื้นที่ทั้งหมด
          margin: 0, // ลบระยะห่างรอบขอบ
          padding: 0, // ลบระยะห่างภายใน
          width: '99vw', // ความกว้างเต็มหน้าจอ
          height: '40vh', // ความสูงเต็มหน้าจอ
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
              <DatabaseOutlined 
                style={{ 
                  fontSize: '64px', 
                  color: 'rgba(255,255,255,0.7)', 
                  marginBottom: '16px' 
                }} 
              />
              <Title 
                level={1} 
                style={{ 
                  color: 'white', 
                  marginBottom: '16px',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)' 
                }}
              >
                INVENTORY COUNT MANAGEMENT
              </Title>
              
              <Text 
                style={{ 
                  color: 'rgba(255,255,255,0.85)', 
                  fontSize: '16px',
                  display: 'block',
                  marginBottom: '24px' 
                }}
              >
                Optimize your inventory, streamline operations, and drive efficiency
              </Text>
              
              <Space.Compact style={{ width: '100%', maxWidth: '600px' }}>
                <Input.Search
                  placeholder="Search warehouses, inventory, locations..."
                  enterButton={
                    <Button 
                      type="primary" 
                      icon={<SearchOutlined />}
                      style={{ 
                        backgroundColor: '#FF7236', 
                        borderColor: '#FF7236' 
                      }}
                    >
                      Search
                    </Button>
                  }
                  size="large"
                  //onSearch={handleSearch}
                  //onChange={(e) => handleSearch(e.target.value)}
                  style={{ borderRadius: '4px' }}
                />
              </Space.Compact>
            </Col>
          </Row>
        </div>
        
      </Header>
      <Content style={{ padding: '24px 50px' }}> 
      <Link to="/count/create">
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
                    background: '#10515F',
                    borderRadius: '4px',
                    width: '240px',
                    height: '50px',
                    marginTop: '-50px',
                    marginBottom: '20px',
                  }}
                  // onClick={handleAddWarehouse}
                >
                  New Count
                </Button>
              </div>
              </Link>
          <Card>
            <Table
              columns={columns}
              dataSource={count}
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

export default PageCount;