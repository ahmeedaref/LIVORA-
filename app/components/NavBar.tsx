"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SideNav from "./SideNav";
import { Container } from "react-bootstrap";

const links = [
  { to: "/", txt: "Home" },
  { to: "/about-us", txt: "About Us" },
  { to: "/services", txt: "Collections" },
  { to: "/projects", txt: "Our Sofas" },
  { to: "/partners", txt: "Our Brands" },
  { to: "/contact", txt: "Contact" }
];

function NavBar() {
  const pathname = usePathname();

  return (
    <div id="Nav">
      <Container>
        <div className="livora-navbar">
          {/* Logo */}
          <div className="navbar-brand">
            <Link href="/" aria-label="LIVORA Home">
              <Image
                src="/new/logo.JPG"
                alt="LIVORA Sofas"
                width={150}
                height={70}
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="navbar-links">
            {links.map((link) => {
              const isActive =
                link.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.to);

              return (
                <Link
                  href={link.to}
                  key={link.to}
                  className={isActive ? "nav-link active" : "nav-link"}
                >
                  {link.txt}
                </Link>
              );
            })}
          </nav>

          {/* Right Side */}
          <div className="navbar-actions">
            <Link href="/contact" className="navbar-cta">
              Let&apos;s Talk
              <span>→</span>
            </Link>

            <div className="mobile-menu">
              <SideNav />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default NavBar;
