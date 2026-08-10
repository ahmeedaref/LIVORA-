import React from "react";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";

const materials = [
  {
    title: "Premium Fabrics",
    description:
      "Soft, durable fabrics selected to provide comfort while adding elegance and character to every sofa.",
    image: "/new/3.JPG"
  },
  {
    title: "Quality Craftsmanship",
    description:
      "Every LIVORA sofa is carefully crafted with attention to detail, structure, stitching, and finishing.",
    image: "/new/4.JPG"
  },
  {
    title: "Comfort First",
    description:
      "Our designs combine supportive seating with soft materials to create a comfortable everyday experience.",
    image: "/new/5.JPG"
  },
  {
    title: "Modern Designs",
    description:
      "Contemporary shapes and refined details designed to complement modern living spaces.",
    image: "/new/6.JPG"
  },
  {
    title: "Elegant Finishes",
    description:
      "Carefully selected colors, textures, and finishes that make your furniture stand out.",
    image: "/new/7.JPG"
  },
  {
    title: "Made for Living",
    description:
      "Furniture designed not only to look beautiful, but to become part of your everyday life.",
    image: "/new/8.JPG"
  }
];

function Partners() {
  return (
    <main className="livora-quality">
      <Container>
        <div className="quality-header">
          <span className="section-label">WHY LIVORA</span>

          <h1>Made for Comfort. Designed for Life.</h1>

          <p>
            We believe a great sofa should combine beautiful design, lasting
            quality, and exceptional comfort. Discover what makes LIVORA
            different.
          </p>
        </div>

        <Row className="g-4">
          {materials.map((item) => (
            <Col md={6} lg={4} key={item.title}>
              <article className="quality-card">
                <div className="quality-image">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                <div className="quality-content">
                  <h2>{item.title}</h2>

                  <p>{item.description}</p>
                </div>
              </article>
            </Col>
          ))}
        </Row>

        <div className="quality-bottom">
          <span className="section-label">LIVORA PROMISE</span>

          <h2>Beautiful Sofas. Better Living.</h2>

          <p>
            From the first idea to the final detail, LIVORA focuses on creating
            furniture that feels as good as it looks. Our goal is simple:
            exceptional comfort, timeless style, and quality you can enjoy every
            day.
          </p>
        </div>
      </Container>
    </main>
  );
}

export default Partners;
