import { Result } from 'antd';

const NoEmployeePage = () => {

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <Result
        status="404"
        title="คุณไม่ใช่พนักงานของเรา"
        subTitle="ไม่พบข้อมูลพนักงานของคุณในระบบ"
      />
    </div>
  );
};

export default NoEmployeePage;
