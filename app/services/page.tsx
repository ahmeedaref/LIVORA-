
import React from "react";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import { collections } from "../helper/helper";

function Page() {
  return (
    <main className="livora-services">
      <Container>
        <div className="services-header">
          <span className="section-label">LIVORA COLLECTIONS</span>

          <h1>Designed for Comfort</h1>

          <p>
            Explore our carefully selected furniture collections, created to
            bring comfort, elegance, and character to every living space.
          </p>
        </div>

        <Row className="g-4">
          {collections.map((collection, index) => (
            <Col md={6} key={collection.title}>
              <article className="service-card">
                <div className="service-image">
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                <div className="service-content">
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2>{collection.title}</h2>

                  <p>{collection.description}</p>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </main>
  );
}

export default Page;

