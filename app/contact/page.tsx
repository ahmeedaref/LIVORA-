"use client";

import Link from "next/link";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa6";
import { contactLinks } from "../helper/helper";

function Contact() {
  return (
    <main className="livora-contact-page custom-height">
      <Container>
        {/* Page Header */}
        <div className="livora-page-heading text-center">
          <span className="section-label">GET IN TOUCH</span>

          <h1>Let&apos;s Talk About Your Space</h1>

          <p>
            Whether you are looking for the perfect sofa or need help choosing
            the right style for your home, our team is here to help.
          </p>
        </div>

        {/* Contact Information */}
        <Row className="g-4 mb-5">
          {contactLinks.map((link, i) => (
            <Col key={i} lg={3} md={6}>
              <div className="livora-contact-card">
                <div className="livora-contact-icon">
                  <Image src={link.img} alt={link.txt} width={45} height={45} />
                </div>

                <h3>{link.txt}</h3>

                {link.to ? (
                  <Link href={link.to}>{link.info}</Link>
                ) : (
                  <span>{link.info}</span>
                )}
              </div>
            </Col>
          ))}
        </Row>

        {/* Contact Form */}
        <Row className="justify-content-center">
          <Col lg={8} xl={7}>
            <div className="livora-contact-form">
              <div className="text-center mb-4">
                <span className="section-label">CONTACT LIVORA</span>

                <h2>We&apos;d Love to Hear From You</h2>

                <p>
                  Have a question about our collections, materials,
                  availability, or finding the right sofa for your home? Send us
                  a message and our team will get back to you.
                </p>
              </div>

              <form>
                <Row>
                  <Col md={6}>
                    <div className="form-group">
                      <label htmlFor="name">Name</label>

                      <input type="text" id="name" placeholder="Your name" />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>

                      <input
                        type="tel"
                        id="phone"
                        placeholder="Your phone number"
                      />
                    </div>
                  </Col>
                </Row>

                <div className="form-group">
                  <label htmlFor="email">Email</label>

                  <input
                    type="email"
                    id="email"
                    placeholder="Your email address"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>

                  <textarea id="message" placeholder="How can we help you?" />
                </div>

                <button type="submit" className="livora-submit-btn">
                  Send Message
                  <FaArrowRight />
                </button>
              </form>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Contact;
