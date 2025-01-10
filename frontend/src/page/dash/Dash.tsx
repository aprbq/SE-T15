import React from "react";
import { Layout, Carousel, Row, Col } from "antd";
import "./Dash.css";

const { Header, Content } = Layout;

const HomePage: React.FC = () => {
  const carouselContent = [
    "Welcome to Our Team!",
    "Collaborate with Excellence",
    "Together We Achieve More",
    "Striving for Success",
  ];

  const sections = [
    {
      image: "../../assets/image1.jpg",
      description:
        "Our team is committed to delivering the best results through collaboration and innovation.",
    },
    {
      image: "../../assets/image2.jpg",
      description:
        "We focus on achieving success together with our collective effort and dedication.",
    },
    {
      image: "../../assets/image3.jpg",
      description:
        "Striving for excellence is at the heart of everything we do.",
    },
  ];

  return (
    <Layout className="home-layout">
      <Header className="home-header">
        <Carousel autoplay dotPosition="bottom">
          {carouselContent.map((text, index) => (
            <div key={index} className="home-carousel-slide">
              <div className="home-carousel-content">
                <h2>{text}</h2>
              </div>
            </div>
          ))}
        </Carousel>
      </Header>
      <Content className="home-content">
        {sections.map((section, index) => (
          <Row
            key={index}
            className="home-section"
            style={{ flexDirection: index % 2 === 0 ? "row" : "row-reverse" }}
          >
            <Col xs={24} md={12}>
              <div className="home-section-image">
                <img src={section.image} alt={`Section ${index + 1}`} />
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div className="home-section-description">
                <p>{section.description}</p>
              </div>
            </Col>
          </Row>
        ))}
      </Content>
    </Layout>
  );
};

export default HomePage;
