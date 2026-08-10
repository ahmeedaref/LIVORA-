"use client";

import { Col, Container, Row } from "react-bootstrap";
import { FaCouch, FaGem, FaTruck, FaCheckCircle } from "react-icons/fa";

function CustomCards() {
  return (
    <Container className="py-5">
      {/* Features */}
      <Row className="g-4 text-center">
        <Col md={6} lg={4}>
          <div className="icon-div">
            <FaCouch className="icon" />
            <h4>Premium Comfort</h4>
            <p>
              Carefully designed sofas made with high-quality materials to
              provide exceptional comfort for your home.
            </p>
          </div>
        </Col>

        <Col md={6} lg={4}>
          <div className="icon-div">
            <FaGem className="icon" />
            <h4>Elegant Design</h4>
            <p>
              Modern and timeless designs that bring style, elegance, and
              personality to every living space.
            </p>
          </div>
        </Col>

        <Col md={6} lg={4}>
          <div className="icon-div">
            <FaTruck className="icon" />
            <h4>Fast Delivery</h4>
            <p>
              We make it easy to bring your favorite sofa home with reliable and
              convenient delivery.
            </p>
          </div>
        </Col>
      </Row>

      {/* Why Choose Us */}
      <Row className="mt-5 pt-4">
        <Col sm={12} className="text-center mb-4">
          <span className="section-label">WHY CHOOSE US</span>
          <h2 className="fw-bold">Made For Your Home</h2>
          <p>
            We combine quality craftsmanship, beautiful designs, and comfort to
            create sofas you will love for years.
          </p>
        </Col>

        <Col md={4} className="text-center">
          <FaCheckCircle className="icon" />
          <h5 className="mt-3">Quality Materials</h5>
          <p>
            Premium fabrics, strong frames, and carefully selected materials.
          </p>
        </Col>

        <Col md={4} className="text-center">
          <FaCheckCircle className="icon" />
          <h5 className="mt-3">Beautiful Styles</h5>
          <p>
            A collection designed to fit modern, classic, and elegant homes.
          </p>
        </Col>

        <Col md={4} className="text-center">
          <FaCheckCircle className="icon" />
          <h5 className="mt-3">Customer First</h5>
          <p>
            We focus on making your shopping experience simple and enjoyable.
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default CustomCards;
