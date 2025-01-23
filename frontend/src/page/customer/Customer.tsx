import React, { useState, useEffect } from "react";
import { Layout, Card, Input, Button, Row, Col, Modal, Form, message, Select, Upload, Space, Tag } from "antd";
import { SearchOutlined, UpOutlined, PlusOutlined } from "@ant-design/icons";
import { CustomerInterface, GendersInterface } from "../../interfaces/InterfaceFull";
import { GetAllCustomers, GetGender, CreateCustomer, UpdateCustomersById, DeleteCustomersById } from "../../services/https/index";
import type { GetProp, UploadFile, UploadProps } from "antd";
import ImgCrop from "antd-img-crop";
import rating from "../../assets/rating.png";
import "./Customer.css";

const { Header, Content } = Layout;
const { Option } = Select;
type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

const Customer: React.FC = () => {
  const [customers, setCustomers] = useState<CustomerInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [genders, setGenders] = useState<GendersInterface[]>([]);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGender, setSelectedGender] = useState<string>("");
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedCustomers, setSelectedCustomers] = useState<CustomerInterface | null>(null);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const getcustomers = async () => {
    let res = await GetAllCustomers();
    if (res) {
      setCustomers(res.data);
    }
  };

  const getGender = async () => {
    let res = await GetGender();
    if (res && Array.isArray(res.data)) {
      setGenders(res.data);
    }
  };

  useEffect(() => {
    getcustomers();
    getGender();
  }, []);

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

  const onFinishFailed = (errorInfo: any) => {
    console.error("Form submission failed: ", errorInfo);
    message.error("กรุณากรอกข้อมูลให้ครบถ้วน!");
  };

  const onFinish = async (values: CustomerInterface) => {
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

    const res = await CreateCustomer(values);
    if (res.status == 201) {
      message.success("บันทึกข้อมูลสำเร็จ");
      await getcustomers();
      form.resetFields();
      setFileList([]);
      closeAddModal();
    } else {
      message.error(res.data.error);
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const queryMatch =
      customer.FirstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.LastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.Number?.toLowerCase().includes(searchQuery.toLowerCase());

    const genderMatch = selectedGender === "" || `#${customer.Gender?.Gender}` === selectedGender;

    return queryMatch && genderMatch;
  });

  const displayedCustomers = filteredCustomers;

  const handleTagClick = (tag: string) => {
    setSelectedGender(tag === selectedGender ? "" : tag);
  };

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

  const showModal = (customer: CustomerInterface) => {
    setSelectedCustomers(customer);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setSelectedCustomers(null);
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

  const handleEditSubmit = async (values: CustomerInterface) => {

    let avatarUrl = selectedCustomers?.Avatar;

    if (fileList.length > 0) {
      const file = fileList[0];
      avatarUrl = file.thumbUrl || file.url;

      if (!avatarUrl) {
        messageApi.error("ไม่สามารถอ่านไฟล์ที่อัปโหลดได้ โปรดลองใหม่อีกครั้ง");
        return;
      }
    }

    values.Avatar = avatarUrl;

    try {
      const res = await UpdateCustomersById(String(selectedCustomers?.ID || ''), values);

      if (res && res.status === 200) {
        messageApi.success("อัปเดตข้อมูลลูกค้าเสร็จสมบูรณ์");

        setSelectedCustomers((prev) => ({
          ...prev,
          ...values,
          Gender: genders.find((gender) => gender.ID === values.GenderID),
        }));

        await getcustomers();
        closeEditModal();
        setFileList([]);
      } else {
        messageApi.error(res.data.error);
      }
    } catch (error) {
      messageApi.error("เกิดข้อผิดพลาดในการอัปเดตข้อมูลลูกค้า โปรดลองใหม่อีกครั้ง");
    }
  };

  const handleDeleteCustomer = () => {
    Modal.confirm({
      title: "Are you sure you want to delete this customer?",
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        const res = await DeleteCustomersById(String(selectedCustomers?.ID));
        if (res && res.status === 200) {
          messageApi.success("Customer deleted successfully");
          await getcustomers();
          closeEditModal();
          closeModal();
        } else {
          const errorMessage = res?.data?.message || "Failed to delete customer";
          messageApi.error(errorMessage);
        }
      },
      onCancel: () => {
        messageApi.info("Delete action canceled");
      },
    });
  };


  return (
    <Layout className="customer-layout">
      <Header className="customer-header">
        <div className="customer-title">
          <h1>CUSTOMER</h1>
          <p>
            Customer success is our mission.
          </p>
        </div>
      </Header>

      <Content className="team-content">
        <div className="team-info">
          <img src={rating} alt="Cus Icon" className="customer-info-icon" />
          <span className="team-info-count-cus">{customers.length}</span>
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

        <div className="search-bar-cus">
          <Input
            placeholder="Search by name or number"
            suffix={<SearchOutlined />}
            className="search-input-cus"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="tag-container">
          {genders.map((gender) => (
            <Tag
              key={gender.ID}
              color={selectedGender === `#${gender.Gender}` ? '#FF7236' : '#10515F'}
              onClick={() => handleTagClick(`#${gender.Gender}`)}
              style={{ cursor: 'pointer', fontWeight: 'bold', borderRadius: '20px', padding: '8px 20px' }}
              className={selectedGender === `#${gender.Gender}` ? '#FF7236' : ''}
            >
              #{gender.Gender}
            </Tag>
          ))}
        </div>

        <div className="tag-divider-cus"></div>

        <Row gutter={[24, 24]} className="team-cards-cus">
          {displayedCustomers.map((customer) => (
            <Col span={6} key={customer.ID}>
              <Card
                className="team-card-cus"
                cover={
                  <div
                    className="card-image-cus"
                    style={{ backgroundImage: `url(${customer.Avatar})` }}
                    onClick={() => showModal(customer)}
                  />
                }
              >
                <Card.Meta
                  title={`${customer.FirstName} ${customer.LastName}`}
                  description={customer.Number}
                  className="card-meta-cus"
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
            className="scroll-to-top-btn-cus"
          />
        )}

        <Modal
          title={
            <div style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold" }}>
              Add New Customer
            </div>
          }
          visible={isAddModalVisible}
          onCancel={closeAddModal}
          footer={null}
        >
          <Form form={form} layout="vertical" onFinish={onFinish} onFinishFailed={onFinishFailed}>
            <Form.Item
              label="First Name"
              name="FirstName"
              rules={[
                { required: true, message: "Please enter first name" },
                {
                  pattern: /^[A-Za-z\s]+$/,
                  message: "First name can only contain letters",
                },
              ]}
            >
              <Input placeholder="Enter first name" id={"FirstName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Last Name"
              name="LastName"
              rules={[
                { required: true, message: "Please enter last name" },
                {
                  pattern: /^[A-Za-z\s]+$/,
                  message: "Last name can only contain letters",
                },]}
            >
              <Input placeholder="Enter last name" id={"LastName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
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
              label="Phone Number"
              name="Number"
              rules={[
                { required: true, message: "Please enter Phone Number" },
                {
                  pattern: /^[0]\d{9}$/,
                  message: "Phone number must be exactly 10 digits and start with '0'!",
                },
              ]}
            >
              <Input placeholder="Enter last name" id={"Number"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Email"
              name="Email"
              rules={[
                { required: true, type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input placeholder="Enter email" id={"Email"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Password"
              name="Password"
              rules={[
                { required: true, message: "Please enter a password!" },
                { min: 8, message: "Password must be at least 8 characters long" },
              ]}
            >
              <Input.Password placeholder="Enter password" id={"Password"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Address"
              name="Address"
              rules={[{ required: true, message: "Please enter an address!" }]}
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
                if (selectedCustomers) {
                  const textData = `
                    Name: ${selectedCustomers.FirstName} ${selectedCustomers.LastName}
                    Gender: ${selectedCustomers.Gender?.Gender || "-"}
                    Phone Number: ${selectedCustomers.Number || "-"}
                    Email: ${selectedCustomers.Email || "-"}
                    Address: ${selectedCustomers.Address || "-"}
                  `;
                  const blob = new Blob([textData], { type: "text/plain" });
                  const link = document.createElement("a");
                  link.href = URL.createObjectURL(blob);
                  link.download = `${selectedCustomers.FirstName}_${selectedCustomers.LastName}.txt`;
                  link.click();
                } else {
                  console.error("No customer is selected.");
                }
              }}
            >
              DOWNLOAD TXT
            </Button>,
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
                  form.setFieldsValue(selectedCustomers);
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
                if (selectedCustomers && selectedCustomers.Email) {
                  window.location.href = `mailto:${selectedCustomers.Email}`;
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
          {selectedCustomers && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: "25px" }}>
              <div>
                {selectedCustomers.Avatar ? (
                  <img
                    src={selectedCustomers.Avatar}
                    alt="Customer Avatar"
                    style={{
                      width: "auto", height: "300px", borderRadius: "10px", objectFit: "cover",
                    }}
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
                  <strong>Name: </strong> {selectedCustomers.FirstName} {selectedCustomers.LastName}
                </p>
                <p>
                  <strong>Gender: </strong> {selectedCustomers.Gender?.Gender}
                </p>
                <p>
                  <strong>Phone Number: </strong> {selectedCustomers.Number}
                </p>
                <p>
                  <strong>Email: </strong> {selectedCustomers.Email}
                </p>
                <p>
                  <strong>Address: </strong> {selectedCustomers.Address}
                </p>
              </div>
            </div>
          )}
        </Modal>
        {contextHolder}
        <Modal
          title={
            <div style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold" }}>
              Edit Customer
            </div>
          }
          visible={isEditModalVisible}
          onCancel={closeEditModal}
          footer={null}
        >
          <Form form={form} layout="vertical" onFinish={handleEditSubmit}>
            <Form.Item
              label="First Name"
              name="FirstName"
              rules={[{ required: true, message: "Please enter first name" }]}
            >
              <Input placeholder="Enter first name" id={"FirstName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
            </Form.Item>
            <Form.Item
              label="Last Name"
              name="LastName"
              rules={[{ required: true, message: "Please enter last name" }]}
            >
              <Input placeholder="Enter last name" id={"LastName"} style={{ width: "134%", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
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
              label="Phone Number"
              name="Number"
              rules={[{ required: true, message: "Please enter phone number" }, {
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
                >
                  CANCEL
                </Button>
                <Button
                  danger
                  onClick={handleDeleteCustomer}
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
                  }}
                >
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

export default Customer;
