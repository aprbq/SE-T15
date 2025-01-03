import React, { useEffect, useState } from "react";
import { Button, message, Typography, Modal, Select, Form,InputNumber } from "antd";

import "./supplier.css";

const Supplier: React.FC = () => {
    const [messageApi, contextHolder] = message.useMessage();
      const [loading, setLoading] = useState(false);


    useEffect(() => {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
    }, 500)
    },[]);

    return(
    <div>
    {contextHolder}
      {loading ? (
        <div className="loading-overlay">
          <img src={"../../../src/assets/loading.gif"} alt="Loading..." />
        </div>
      ) : (
        <div>
            <div style={{ padding: "20px",height:"200px" }} className="banner-2">
                <h1>SUPPLIER</h1>
            </div>
            <div>
              <div>

              </div>
              <div>
                
              </div>
            </div>
        </div>
      )} 
    </div>
    );
};

export default Supplier;