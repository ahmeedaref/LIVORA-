"use client";

import React from "react";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";

const products = [
  {
    title: "Modern Sofa",
    category: "Modern Collection",
    description:
      "A contemporary sofa designed with clean lines, comfortable seating, and a refined look.",
    image: "/new/1.JPG"
  },
  {
    title: "Elegant Living Sofa",
    category: "Living Room",
    description:
      "A stylish and comfortable piece designed to become the centerpiece of your living room.",
    image: "/new/2.JPG"
  },
  {
    title: "Premium Sofa",
    category: "Luxury Collection",
    description:
      "Sophisticated design and premium details created for elegant and comfortable interiors.",
    image: "/new/3.JPG"
  },
  {
    title: "Classic Sofa",
    category: "Classic Collection",
    description:
      "A timeless design that combines traditional elegance with everyday comfort.",
    image: "/new/4.JPG"
  },
  {
    title: "Contemporary Sofa",
    category: "Modern Collection",
    description:
      "A modern statement piece designed to bring character and comfort to your home.",
    image: "/new/5.JPG"
  },
  {
    title: "Luxury Living",
    category: "Luxury Collection",
    description:
      "Refined materials, elegant proportions, and exceptional comfort for sophisticated spaces.",
    image: "/new/6.JPG"
  },
  {
    title: "Family Comfort",
    category: "Living Room",
    description:
      "Spacious and comfortable seating designed for relaxing moments with family and friends.",
    image: "/new/7.JPG"
  },
  {
    title: "Signature Design",
    category: "Signature Collection",
    description:
      "A distinctive sofa design created for customers looking for something truly special.",
    image: "/new/8.JPG"
  }
];

function Projects() {
  return (
    <main className="custom-height livora-products-page">
      <Container>
        {/* Page Header */}
        <div className="livora-page-heading text-center">
          <span className="section-label">LIVORA COLLECTION</span>

          <h1>Our Sofa Collection</h1>

          <p>
            Discover our carefully selected range of sofas, combining comfort,
            quality, and timeless design for every living space.
          </p>
        </div>

        {/* Products */}
        <Row className="g-4">
          {products.map((product) => (
            <Col md={6} lg={4} xl={3} key={product.title}>
              <div className="livora-product-card">
                <div className="livora-product-image">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>

                <div className="livora-product-content">
                  <span>{product.category}</span>

                  <h2>{product.title}</h2>

                  <p>{product.description}</p>

                  <button type="button">View Collection</button>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </main>
  );
}

export default Projects;
