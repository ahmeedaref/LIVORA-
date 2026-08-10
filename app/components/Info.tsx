"use client";

import Link from "next/link";
import React from "react";
import { Container } from "react-bootstrap";
import {
  FaFacebookF,
  FaInstagram,
  FaPhone,
  FaTwitter,
  FaYoutube
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

function Info() {
  return (
    <div id="info" className="d-none d-lg-block">
      <Container className="d-flex justify-content-between align-items-center">
        <div className="d-flex gap-3 align-items-center flex-wrap">
          <Link
            href="tel:+201000000000"
            className="d-flex align-items-center gap-1"
          >
            <FaPhone size={12} />
            <span>+20 100 000 0000</span>
          </Link>

          <Link
            href="mailto:hello@livora.com"
            className="d-flex align-items-center gap-1"
          >
            <MdEmail size={18} />
            <span>hello@livora.com</span>
          </Link>
        </div>

        <div className="social-links d-flex gap-2 align-items-center">
          <Link
            href="https://facebook.com/livora"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </Link>

          <Link
            href="https://youtube.com/@livora"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <FaYoutube />
          </Link>

          <Link
            href="https://instagram.com/livora"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </Link>

          <Link
            href="https://x.com/livora"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            <FaTwitter />
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default Info;
