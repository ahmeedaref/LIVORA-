import React from "react";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";

function Page() {
  return (
    <div className="custom-height" id="about-us">
      <Container>
        <Row className="align-items-center g-5">
          <Col md={7}>
            <span className="section-label">ABOUT LIVORA</span>

            <h1 className="fw-bold m-color">Comfort Made Beautiful</h1>

            <p>
              Welcome to <strong>LIVORA</strong>, a modern sofa brand created
              for people who believe that comfort and beautiful design should go
              hand in hand.
            </p>

            <p>
              We create sofas that are more than just furniture. Every piece is
              designed to become part of your home, your conversations, your
              relaxation, and your everyday moments.
            </p>

            <p>
              From carefully selected materials to thoughtful designs, we focus
              on creating comfortable and elegant pieces that make your living
              space feel truly yours.
            </p>
          </Col>

          <Col md={5}>
            <Image
              src="/new/1.JPG"
              alt="LIVORA sofa collection"
              width={800}
              height={600}
              className="img-fluid rounded-4 shadow-sm"
            />
          </Col>

          <Col sm={12}>
            <hr />
          </Col>

          <Col md={5}>
            <Image
              src="/new/2.JPG"
              alt="LIVORA modern sofa"
              width={800}
              height={600}
              className="img-fluid rounded-4 shadow-sm"
            />
          </Col>

          <Col md={7}>
            <span className="section-label">OUR VISION</span>

            <h2 className="fw-bold m-color">
              Beautiful Living, Better Comfort
            </h2>

            <p>
              Our vision is to make high-quality, stylish sofas accessible to
              every home. We want LIVORA to become a brand people trust when
              they are looking for comfort, quality, and timeless design.
            </p>

            <p>
              We continuously explore new styles, materials, and ideas to create
              furniture that feels modern today and beautiful for years to come.
            </p>
          </Col>

          <Col sm={12}>
            <hr />
          </Col>

          <Col md={7}>
            <span className="section-label">OUR PROMISE</span>

            <h2 className="fw-bold m-color">Quality You Can Feel</h2>

            <p>
              At LIVORA, quality is at the heart of everything we do. We pay
              attention to the details that matter, from the structure and
              materials to the finishing touches.
            </p>

            <p>
              Our goal is simple: to create sofas that look beautiful, feel
              comfortable, and become a lasting part of your home.
            </p>
          </Col>

          <Col md={5}>
            <Image
              src="/new/3.JPG"
              alt="LIVORA sofa design"
              width={800}
              height={600}
              className="img-fluid rounded-4 shadow-sm"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Page;
