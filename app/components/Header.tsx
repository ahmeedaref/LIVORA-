import React from "react";
import NavBar from "./NavBar";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaPhone,
  FaYoutube,
  FaTwitter
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

function Header() {
  return (
    <header>
      <NavBar />

      <div className="custom-header">
        <div className="hero-content">
          <span className="hero-label">LIVORA SOFAS</span>

          <h1>Comfort Designed for Beautiful Living</h1>

          <p>
            Discover beautifully crafted sofas designed to bring comfort,
            elegance, and personality to your home. At LIVORA, we combine
            quality materials with modern design to create pieces you will love
            every day.
          </p>

          <div className="hero-actions">
            <Link className="hero-btn primary-btn" href="/projects">
              Explore Collection
            </Link>

            <Link className="hero-btn secondary-btn" href="/contact">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="social-links">
          <Link
            href="tel:+201000000000"
            className="d-flex align-items-center gap-1"
          >
            <FaPhone className="icon" />
          </Link>

          <Link
            href="mailto:hello@livora.com"
            className="d-flex align-items-center gap-1"
          >
            <MdEmail className="icon" />
          </Link>

          <Link href="#" target="_blank">
            <FaFacebookF className="icon" />
          </Link>

          <Link href="#" target="_blank">
            <FaYoutube className="icon" />
          </Link>

          <Link href="#" target="_blank">
            <FaInstagram className="icon" />
          </Link>

          <Link href="#" target="_blank">
            <FaTwitter className="icon" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
