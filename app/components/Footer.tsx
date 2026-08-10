"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import {
FaFacebookF,
FaInstagram,
FaTwitter,
FaYoutube,
} from "react-icons/fa6";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import ScrollToTop from "./ScrollToTop";

const footerLinks = [
{ to: "/", label: "Home" },
{ to: "/about-us", label: "About Us" },
{ to: "/services", label: "Collections" },
{ to: "/projects", label: "Our Sofas" },
{ to: "/partners", label: "Our Brands" },
{ to: "/contact", label: "Contact" },
];

const collections = [
"Modern Collection",
"Classic Collection",
"Luxury Collection",
"Living Room",
];

function Footer() {
return ( <footer id="footer"> <Container> <Row className="footer-main gy-5">
{/* Brand */} <Col lg={4} md={6}> <div className="footer-brand"> <Link href="/" className="footer-logo" aria-label="LIVORA Home"> <Image
               src="/new/logo.JPG"
               alt="LIVORA Sofas"
               width={150}
               height={70}
             /> </Link>

```
          <p>
            Discover comfort, elegance, and timeless design with LIVORA.
            Beautiful sofas designed to make every space feel like home.
          </p>

          <div className="footer-social">
            <Link href="#" aria-label="Facebook">
              <FaFacebookF />
            </Link>

            <Link href="#" aria-label="Instagram">
              <FaInstagram />
            </Link>

            <Link href="#" aria-label="Twitter">
              <FaTwitter />
            </Link>

            <Link href="#" aria-label="YouTube">
              <FaYoutube />
            </Link>
          </div>
        </div>
      </Col>

      {/* Explore */}
      <Col lg={2} md={6}>
        <div className="footer-column">
          <h4>Explore</h4>

          <div className="footer-links">
            {footerLinks.map((link) => (
              <Link href={link.to} key={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Col>

      {/* Collections */}
      <Col lg={2} md={6}>
        <div className="footer-column">
          <h4>Collections</h4>

          <div className="footer-links">
            {collections.map((collection) => (
              <Link href="/services" key={collection}>
                {collection}
              </Link>
            ))}
          </div>
        </div>
      </Col>

      {/* Contact */}
      <Col lg={4} md={6}>
        <div className="footer-column footer-contact">
          <h4>Get In Touch</h4>

          <Link
            href="/contact"
            className="footer-contact-item footer-contact-link"
          >
            <MdEmail />
            <span>Contact us through our website</span>
          </Link>

          <Link
            href="/contact"
            className="footer-contact-item footer-contact-link"
          >
            <MdPhone />
            <span>Speak with our team</span>
          </Link>

          <div className="footer-contact-item">
            <MdLocationOn />
            <span>Visit our showroom</span>
          </div>

          <Link href="/contact" className="footer-contact-button">
            Contact LIVORA
            <span>→</span>
          </Link>
        </div>
      </Col>
    </Row>

    {/* Bottom */}
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} LIVORA. All rights reserved.</p>

      <div className="footer-bottom-links">
        <Link href="/about-us">About LIVORA</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <ScrollToTop />
    </div>
  </Container>
</footer>


);
}

export default Footer;
