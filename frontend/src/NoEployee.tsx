import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

const NoEmployeePage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate('/'); 
  };

  return (
    <div style={{ 
      padding: '50px', 
      textAlign: 'center', 
      background: '#f0f2f5', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center' 
    }}>
      <Result
        status="404"
        title={<span style={{ fontSize: '24px', color: '#ff4d4f' }}>คุณไม่ใช่พนักงานของเรา</span>}
        subTitle={<span style={{ fontSize: '18px', color: '#595959' }}>ไม่พบข้อมูลพนักงานของคุณในระบบ</span>}
        extra={
          <Button 
            type="primary" 
            size="large" 
            onClick={handleGoBack} 
            style={{ borderRadius: '5px', background: '#1890ff', borderColor: '#1890ff' }}
          >
            กลับไปหน้าเข้าสู่ระบบ
          </Button>
        }
      />
    </div>
  );
};

export default NoEmployeePage;
