import React, { useState, useEffect } from "react";
import { Layout, Card, Input, Button, Row, Col, Modal, Form, message, Select, Upload, Space, DatePicker } from "antd";
import { UpOutlined, PlusOutlined } from "@ant-design/icons";
import { EmployeeInterface, GendersInterface, PositionsInterface, WarehousesInterface } from "../../interfaces/InterfaceFull";
import { GetAllEmployees, CreateEmployee, GetGender, GetPositions, GetWarehouses, DeleteEmployeeById, UpdateEmployeeById } from "../../services/https/index";
import type { GetProp, UploadFile, UploadProps } from "antd";
import ImgCrop from "antd-img-crop";
import dayjs from "dayjs";
import staff from "../../assets/staff.png"
import "./Employee.css";

const { Header, Content } = Layout;
const { Option } = Select;
type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

const Employee: React.FC = () => {
  const [employees, setEmployees] = useState<EmployeeInterface[]>([]);
  const [genders, setGenders] = useState<GendersInterface[]>([]);
  const [positions, setPositions] = useState<PositionsInterface[]>([]);
  const [warehouses, setWarehouses] = useState<WarehousesInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTagsEmployee, setSelectedTagsEmployee] = useState<string[]>([]);
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeInterface | null>(null);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const getEmployees = async () => {
    let res = await GetAllEmployees();
    console.log("API Response:", res);
    if (res) {
      setEmployees(res.data);
    }
  };

  const getGender = async () => {
    let res = await GetGender();
    if (res && Array.isArray(res.data)) {
      setGenders(res.data);
    }
  };

  const getPosition = async () => {
    let res = await GetPositions();
    if (res && Array.isArray(res.data)) {
      setPositions(res.data);
    }
  };

  const getWarehouses = async () => {
    let res = await GetWarehouses();
    if (res && Array.isArray(res.data)) {
      setWarehouses(res.data);
    }
  };

  useEffect(() => {
    getEmployees();
    getGender();
    getPosition();
    getWarehouses();
  }, []);

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.E_FirstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.E_LastName?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags = selectedTagsEmployee.length === 0 || selectedTagsEmployee.every((tag) =>
      employee.Position?.Position.toLowerCase().includes(tag.toLowerCase()) ||
      employee.Warehouse?.warehouse_name.toLowerCase().includes(tag.toLowerCase())
    );

    return matchesSearch && matchesTags;
  });

  const displayedEmployees = filteredEmployees;

  const handleTagChange = (value: string, type: 'positions' | 'warehouses') => {
    if (type === 'positions') {
      setSelectedTagsEmployee(value ? [value] : []);
    } else if (type === 'warehouses') {
      setSelectedTagsEmployee(value ? [value] : []);
    }
  };


  const renderSearchBarAndDropdowns = () => (
    <div className="employee-search-bar">
      <input
        type="text"
        className="employee-search-input"
        placeholder="Search Firstname and Lastname"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <div className="employee-search-tags-container">
        <div className="employee-search-left-container">
          <Select
            allowClear
            placeholder="Select Position"
            onChange={(value) => handleTagChange(value, 'positions')}
            className="employee-search-dropdown employee-search-dropdown-position"
          >
            {positions.map((position) => (
              <Select.Option key={position.ID} value={position.Position}>
                {position.Position}
              </Select.Option>
            ))}
          </Select>
        </div>
        <div className="employee-search-right-container">
          <Select
            allowClear
            placeholder="Select Warehouse"
            onChange={(value) => handleTagChange(value, 'warehouses')}
            className="employee-search-dropdown employee-search-dropdown-warehouse"
          >
            {warehouses.map((warehouse) => (
              <Select.Option key={warehouse.id} value={warehouse.warehouse_name}>
                {warehouse.warehouse_name}
              </Select.Option>
            ))}
          </Select>
        </div>
      </div>
    </div>
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showModal = (employee: EmployeeInterface) => {
    setSelectedEmployee(employee);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setSelectedEmployee(null);
  };

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const closeAddModal = () => {
    setIsAddModalVisible(false);
    form.resetFields();
  };

  const showEditModal = () => {
    setIsEditModalVisible(true);
  };

  const closeEditModal = () => {
    setIsEditModalVisible(false);
    form.resetFields();
  };

  const onFinishFailed = (errorInfo: any) => {
    console.error("Form submission failed: ", errorInfo);
    message.error("กรุณากรอกข้อมูลให้ครบถ้วน!");
  };

  const onFinish = async (values: EmployeeInterface) => {
    if (fileList.length === 0) {
      message.error("กรุณาอัปโหลดรูปประจำตัว!");
      return;
    }

    const avatarUrl = fileList[0].thumbUrl || fileList[0].url;
    if (!avatarUrl) {
      message.error("ไม่สามารถอ่านไฟล์รูปได้!");
      return;
    }

    values.Avatar = avatarUrl;

    const selectedPosition = positions.find(
      (position) => position.ID === values.PositionID
    );
    if (selectedPosition) {
      values.AccessLevel = selectedPosition.Position;
    } else {
      message.error("กรุณาเลือกตำแหน่งงานที่ถูกต้อง!");
      return;
    }

    const res = await CreateEmployee(values);
    console.log("create: ", res)
    if (res.status == 201) {
      message.success("บันทึกข้อมูลสำเร็จ");
      await getEmployees();
      form.resetFields();
      setFileList([]);
      closeAddModal();
    } else {
      message.error(res.data.error);
    }
  };

  const handleEditSubmit = async (values: EmployeeInterface) => {
    if (!values.PositionID) {
      messageApi.error("กรุณาเลือกตำแหน่งงาน");
      return;
    }

    const selectedPosition = positions.find((item) => item.ID === values.PositionID);
    if (selectedPosition) {
      values.AccessLevel = selectedPosition.Position;
    }

    const avatarUrl = fileList?.[0]?.thumbUrl || fileList?.[0]?.url;
    if (avatarUrl) {
      values.Avatar = avatarUrl;
    } else {
      values.Avatar = selectedEmployee?.Avatar;
    }

    try {
      const res = await UpdateEmployeeById(String(selectedEmployee?.ID || ''), values);
      if (res && res.status === 200) {
        messageApi.success("ข้อมูลพนักงานได้รับการอัปเดตสำเร็จ");
        setSelectedEmployee((prev) => ({
          ...prev,
          ...values,
          Gender: genders.find((gender) => gender.ID === values.GenderID),
          Position: positions.find((position) => position.ID === values.PositionID),
          Warehouse: warehouses.find((warehouse) => warehouse.ID === values.WarehouseID),
        }));
        await getEmployees();
        closeEditModal();
        setFileList([]);
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("เกิดข้อผิดพลาดในการอัปเดตข้อมูล");
      console.error(error);
    }
  };

  const handleDeleteEmployee = () => {
    Modal.confirm({
      title: "Are you sure you want to delete this employee?",
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        const res = await DeleteEmployeeById(String(selectedEmployee?.ID));
        if (res && res.status === 200) {
          messageApi.success("Employee deleted successfully");
          await getEmployees();
          closeEditModal();
          closeModal();
        } else {
          const errorMessage = res?.data?.message || "Failed to delete employee";
          messageApi.error(errorMessage);
        }
      },
      onCancel: () => {
        messageApi.info("Delete action canceled");
      },
    });
  };

  const onPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as FileType);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  return (
    <Layout className="team-layout">
      <Header className="team-header-em">
        <div className="team-title-em">
          <h1>OUR TEAM</h1>
          <p>
            If you're stressed about work, don’t quit just yet<br />
            because if you do, you'll end up stressing about money too.
          </p>
        </div>
      </Header>

      <Content className="team-content">
        <div className="team-info-em">
          <img src={staff} alt="Team Icon" className="team-info-icon-em" />
          <span className="team-info-count-em">{employees.length}</span>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="add-btn"
            style={{ backgroundColor: "#FF7236", borderColor: "#FF7236" }}
            onClick={showAddModal}
          >
            ADD
          </Button>
        </div>

        <div>
          {contextHolder}
          {renderSearchBarAndDropdowns()}
        </div>

        <div className="tag-divider-cus"></div>

        <Row gutter={[24, 24]} className="team-cards-em">
          {displayedEmployees.map((employee) => (
            <Col span={6} key={employee.ID}>
              <Card
                className="team-card-em"
                cover={
                  <div
                    className="card-image-em"
                    style={{ backgroundImage: `url(${employee.Avatar})` }}
                    onClick={() => showModal(employee)}
                  />
                }
              >
                <Card.Meta
                  title={`${employee.E_FirstName} ${employee.E_LastName}`}
                  description={employee.Position?.Position}
                  className="card-meta-em"
                />
              </Card>
            </Col>
          ))}
        </Row>

        {showScrollToTop && (
          <Button
            type="primary"
            shape="circle"
            icon={<UpOutlined />}
            onClick={scrollToTop}
            className="scroll-to-top-btn-em"
          />
        )}

        <Modal
          title={
            <div style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold" }}>
              Add New Employee
            </div>
          }
          visible={isAddModalVisible}
          onCancel={closeAddModal}
          footer={null}
        >
          <Form form={form} layout="vertical" onFinish={onFinish} onFinishFailed={onFinishFailed}>
            <Form.Item
              label="First Name"
              name="E_FirstName"
              rules={[
                { required: true, message: "Please enter first name" },
                {
                  pattern: /^[A-Za-z\s]+$/,
                  message: "First name can only contain letters",
                },
              ]}
            >
              <Input placeholder="Enter first name" id={"E_FirstName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Last Name"
              name="E_LastName"
              rules={[
                { required: true, message: "Please enter last name" },
                {
                  pattern: /^[A-Za-z\s]+$/,
                  message: "Last name can only contain letters",
                },
              ]}
            >
              <Input placeholder="Enter last name" id={"E_LastName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Gender"
              name="GenderID"
              rules={[{ required: true, message: "Please select a gender!" }]}
            >
              <Select allowClear placeholder="Select gender" id={"GenderID"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
                {genders.map((item) => (
                  <Option value={item.ID} key={item.Gender}>
                    {item.Gender}
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              label="Position"
              name="PositionID"
              rules={[{ required: true, message: "Please select a position" }]}
            >
              <Select
                allowClear
                placeholder="Select position"
                id={"PositionID"}
                style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}
                onChange={(value) => {
                  const selectedPosition = positions.find((item) => item.ID === value);
                  if (selectedPosition) {
                    form.setFieldsValue({ AccessLevel: selectedPosition.Position }); // ตั้งค่าของ AccessLevel โดยอัตโนมัติ
                  }
                }}
              >
                {positions.map((item) => (
                  <Option key={item.ID} value={item.ID}>
                    {item.Position}
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              label="Warehouse"
              name="WarehouseID"
              rules={[{ required: true, message: "Please select a warehouse" }]}
            >
              <Select allowClear placeholder="Select warehouse" id={"WarehouseID"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
                {warehouses.map((item) => (
                  <Option key={item.ID} value={item.ID}>
                    {item.warehouse_name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              label="Start Date"
              name="StartDate"
              rules={[{ required: true, message: "Please select a start date" }]}
            >
              <DatePicker id={"StartDate"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Phone Number"
              name="Number"
              rules={[
                { required: true, message: "Please enter phone number" },
                {
                  pattern: /^[0]\d{9}$/,
                  message: "Phone number must be exactly 10 digits and start with '0'!",
                },
              ]}
            >
              <Input placeholder="Enter phone number" id={"Number"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Email"
              name="Email"
              rules={[
                { required: true, type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input placeholder="Enter email" id={"Email"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Password"
              name="Password"
              rules={[
                { required: true, message: "Please enter password" },
                { min: 8, message: "Password must be at least 8 characters long" },
              ]}
            >
              <Input.Password placeholder="Enter password" id={"Password"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Address"
              name="Address"
              rules={[{ required: true, message: "Please enter address" }]}
            >
              <Input.TextArea placeholder="Enter address" id={"Address"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Avatar"
              name="Avatar"
              valuePropName="fileList"
            >
              <ImgCrop rotationSlider>
                <Upload
                  id={"Avatar"}
                  fileList={fileList}
                  onChange={({ fileList: newFileList }) => {
                    setFileList(newFileList.slice(-1));
                  }}
                  onPreview={onPreview}
                  beforeUpload={(file) => {
                    setFileList([file]);
                    return false;
                  }}
                  maxCount={1}
                  multiple={false}
                  listType="picture-card"
                >
                  {fileList.length < 1 && (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Upload</div>
                    </div>
                  )}
                </Upload>
              </ImgCrop>
            </Form.Item>
            <Form.Item>
              <div style={{ display: "flex", justifyContent: "flex-end", width: "134%" }}>
                <Space>
                  <Button
                    onClick={closeAddModal}
                    style={{
                      backgroundColor: "#ccc",
                      borderColor: "#ccc",
                      color: "#333",
                      borderRadius: "30px",
                      padding: "8px 20px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      transition: "all 0.3s ease",
                    }}
                  >CLOSE</Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    icon={<PlusOutlined />}
                    style={{
                      backgroundColor: "#FF7236",
                      borderColor: "#FF7236",
                      color: "#fff",
                      borderRadius: "30px",
                      padding: "8px 20px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      transition: "all 0.3s ease",
                    }}>
                    SUBMIT
                  </Button>
                </Space>
              </div>
            </Form.Item>
          </Form>
        </Modal>

        <Modal
          title={
            <div style={{ fontSize: "20px", fontWeight: "bold" }}>
              Profile
            </div>
          }
          visible={isModalVisible}
          onCancel={closeModal}
          footer={[
            <Button
              type="link"
              style={{
                marginRight: "10px",
                marginTop: "20px",
                color: "#007bff",
                textDecoration: "underline",
                fontSize: "16px",
                fontWeight: "bold",
                padding: "0",
              }}
              onClick={() => {
                if (selectedEmployee) {
                  const textData = `
                    Name: ${selectedEmployee.E_FirstName} ${selectedEmployee.E_LastName}
                    Gender: ${selectedEmployee.Gender?.Gender || "-"}
                    Position: ${selectedEmployee.Position?.Position || "-"}
                    Warehouse: ${selectedEmployee.Warehouse?.warehouse_name || "-"}
                    Phone Number: ${selectedEmployee.Number || "-"}
                    Email: ${selectedEmployee.Email || "-"}
                    Address: ${selectedEmployee.Address || "-"}
                    Start Date: ${dayjs(selectedEmployee.StartDate).format("DD/MM/YYYY")}
                  `;
                  const blob = new Blob([textData], { type: "text/plain" });
                  const link = document.createElement("a");
                  link.href = URL.createObjectURL(blob);
                  link.download = `${selectedEmployee.E_FirstName}_${selectedEmployee.E_LastName}.txt`;
                  link.click();
                } else {
                  console.error("No employee is selected.");
                }
              }}
            >
              DOWNLOAD TXT
            </Button>
            ,
            <Button
              key="edit"
              type="primary"
              style={{
                backgroundColor: "#FF7236",
                borderColor: "#FF7236",
                color: "#fff",
                borderRadius: "30px",
                padding: "8px 20px",
                fontSize: "16px",
                fontWeight: "bold",
                transition: "all 0.3s ease",
              }}
              onClick={() => {
                setLoading(true);
                setTimeout(() => {
                  setLoading(false);
                  form.setFieldsValue(selectedEmployee);
                  showEditModal();
                }, 1000);
              }}
              loading={loading}
            >
              {loading ? 'Loading...' : 'EDIT'}
            </Button>,
            <Button
              key="email"
              type="default"
              style={{
                backgroundColor: "#4CAF50",
                borderColor: "#4CAF50",
                color: "#fff",
                borderRadius: "30px",
                padding: "8px 20px",
                fontSize: "16px",
                fontWeight: "bold",
                transition: "all 0.3s ease",
              }}
              onClick={() => {
                if (selectedEmployee && selectedEmployee.Email) {
                  window.location.href = `mailto:${selectedEmployee.Email}`;
                } else {
                  console.error("Selected employee or email is missing.");
                }
              }}
            >
              SEND EMAIL
            </Button>
          ]}
          width={800}
        >
          {(
            selectedEmployee && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: "25px" }}>
                <div>
                  {selectedEmployee.Avatar ? (
                    <img
                      src={selectedEmployee.Avatar}
                      alt="Employee Avatar"
                      style={{ width: "auto", height: "300px", borderRadius: "10px", objectFit: "cover" }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).onerror = null;
                        (e.target as HTMLImageElement).src = "https://via.placeholder.com/150";
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "150px",
                        height: "150px",
                        borderRadius: "10px",
                        backgroundColor: "#ccc",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      No Image
                    </div>
                  )}
                </div>

                <div style={{ fontSize: "16px" }}>
                  <p>
                    <strong>Name: </strong> {selectedEmployee.E_FirstName} {selectedEmployee.E_LastName}
                  </p>
                  <p>
                    <strong>Gender: </strong> {selectedEmployee.Gender?.Gender}
                  </p>
                  <p>
                    <strong>Position: </strong> {selectedEmployee.Position?.Position}
                  </p>
                  <p>
                    <strong>Warehouse: </strong> {selectedEmployee.Warehouse?.warehouse_name}
                  </p>
                  <p>
                    <strong>Phone Number: </strong> {selectedEmployee.Number}
                  </p>
                  <p>
                    <strong>Email: </strong> {selectedEmployee.Email}
                  </p>
                  <p>
                    <strong>Address: </strong> {selectedEmployee.Address}
                  </p>
                  <p>
                    <strong>StartDate: </strong>{" "}
                    {dayjs(selectedEmployee.StartDate).format("DD/MM/YYYY")}
                  </p>
                </div>
              </div>
            )
          )}
        </Modal>
        <Modal
          title={
            <div style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold" }}>
              Edit Employee
            </div>
          }
          visible={isEditModalVisible}
          onCancel={closeEditModal}
          footer={null}
        >
          <Form form={form} layout="vertical" onFinish={handleEditSubmit}>
            <Form.Item
              label="First Name"
              name="E_FirstName"
              rules={[{ required: true, message: "Please enter first name" }]}
            >
              <Input placeholder="Enter first name" id={"E_FirstName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Last Name"
              name="E_LastName"
              rules={[{ required: true, message: "Please enter last name" }]}
            >
              <Input placeholder="Enter last name" id={"E_LastName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Gender"
              name="GenderID"
              rules={[{ required: true, message: "Please select a gender!" }]}
            >
              <Select placeholder="Select gender" id={"GenderID"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
                {genders.map((item) => (
                  <Option key={item.ID} value={item.ID}>
                    {item.Gender}
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              label="Position"
              name="PositionID"
              rules={[{ required: true, message: "Please select a position" }]}
            >
              <Select
                allowClear
                placeholder="Select position"
                id={"PositionID"}
                style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}
                onChange={(value) => {
                  const selectedPosition = positions.find((item) => item.ID === value);
                  if (selectedPosition) {
                    form.setFieldsValue({ AccessLevel: selectedPosition.Position });
                  }
                }}
              >
                {positions.map((item) => (
                  <Option key={item.ID} value={item.ID}>
                    {item.Position}
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              label="Warehouse"
              name="WarehouseID"
              rules={[{ required: true, message: "Please select a warehouse" }]}
            >
              <Select allowClear placeholder="Select warehouse" id={"WarehouseID"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
                {warehouses.map((item) => (
                  <Option key={item.ID} value={item.ID}>
                    {item.warehouse_name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              label="Phone Number"
              name="Number"
              rules={[{ required: true, message: "Please enter phone number" },
              {
                pattern: /^[0]\d{9}$/,
                message: "Phone number must be exactly 10 digits and start with '0'!",
              },
              ]}
            >
              <Input placeholder="Enter phone number" id={"Number"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Email"
              name="Email"
              rules={[{ required: true, type: "email", message: "Please enter a valid email!" }]}
            >
              <Input placeholder="Enter email" id={"Email"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Address"
              name="Address"
              rules={[{ required: true, message: "Please enter an address!" }]}
            >
              <Input.TextArea placeholder="Enter address" id={"Address"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item label="Avatar" name="Avatar" valuePropName="fileList">
              <ImgCrop rotationSlider>
                <Upload
                  id={"Avatar"}
                  fileList={fileList}
                  onChange={({ fileList: newFileList }) => {
                    setFileList(newFileList.slice(-1));
                  }}
                  onPreview={onPreview}
                  beforeUpload={(file) => {
                    setFileList([file]);
                    return false;
                  }}
                  maxCount={1}
                  multiple={false}
                  listType="picture-card"
                >
                  {fileList.length < 1 && (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Upload</div>
                    </div>
                  )}
                </Upload>
              </ImgCrop>
            </Form.Item>
            <Form.Item>
              <Space style={{ display: "flex", justifyContent: "flex-end", width: "134%" }}>
                <Button
                  onClick={closeEditModal}
                  style={{
                    backgroundColor: "#ccc",
                    borderColor: "#ccc",
                    color: "#333",
                    borderRadius: "30px",
                    padding: "8px 20px",
                    fontSize: "16px",
                    fontWeight: "bold",
                    transition: "all 0.3s ease",
                  }}
                >CANCEL</Button>
                <Button
                  danger
                  onClick={handleDeleteEmployee}
                  style={{
                    backgroundColor: "#FF4D4F",
                    borderColor: "#FF4D4F",
                    color: "#fff",
                    borderRadius: "30px",
                    padding: "8px 20px",
                    fontSize: "16px",
                    fontWeight: "bold",
                    transition: "all 0.3s ease",
                  }}
                >
                  DELETE
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{
                    backgroundColor: "#FF7236",
                    borderColor: "#FF7236",
                    color: "#fff",
                    borderRadius: "30px",
                    padding: "8px 20px",
                    fontSize: "16px",
                    fontWeight: "bold",
                    transition: "all 0.3s ease",
                  }}>
                  SUBMIT
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Modal>
      </Content>
    </Layout>
  );
};

export default Employee;
