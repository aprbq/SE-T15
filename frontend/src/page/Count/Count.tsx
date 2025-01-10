import { Layout, Typography, Input, Button, Card, Space, Row, Col,Table, message} from 'antd';
import { SearchOutlined, DatabaseOutlined, DeleteTwoTone, PlusOutlined, EditTwoTone} from '@ant-design/icons';
import count1 from "../../assets/count1.png";
import { InventoryCountsInterface } from '../../interfaces/InterfaceFull';
import type { ColumnsType } from 'antd/es/table';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { DeleteCountsById, GetCounts } from '../../services/https';
const { Header, Content } = Layout;
const { Title, Text } = Typography;


function PageCount() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [count, setcounts] = useState<InventoryCountsInterface[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  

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

  // Filtered Warehouses
  const filteredCounts = useMemo(() => {
    const lowercaseQuery = searchQuery.toLowerCase().trim();
  
    if (!lowercaseQuery) return count;
  
    return count.filter((count) => {
      const searchableFields = [
        count.ID?.toString() || '',
        count.counted_quantity?.toString() || ''
      ];
      
      return searchableFields.some(field => field.includes(lowercaseQuery));
    });
  }, [count, searchQuery]);
  
  const handleSearch = (value: string) => {
    setSearchQuery(value);
  };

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
      sorter: (a, b) => (a.counted_quantity || 0) - (b.counted_quantity || 0),
      render: (counted_quantity) => (
        <span >
          {counted_quantity}
        </span>
      ),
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
        {/*  <Button onClick={() => deleteCountById(record.ID)}>
            <DeleteTwoTone twoToneColor="#FF7236" />
          </Button>*/}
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
          background: `url(${count1}) no-repeat center center`,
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
                Add, edit, and improve your inventory count
              </Text>
              
              <Space.Compact style={{ width: '100%', maxWidth: '600px' }}>
                <Input.Search
                  placeholder="Search inventory count..."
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
                    background: '#FF7236',
                    borderRadius: '4px',
                    width: '240px',
                    height: '50px',
                    marginTop: '-50px',
                    marginBottom: '20px',
                  }}
                >
                  New Count
                </Button>
              </div>
              </Link>
          <Card>
            <Table
              columns={columns}
              dataSource={filteredCounts}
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