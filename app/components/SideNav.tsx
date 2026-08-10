"use client";
import Link from "next/link";
import { useState } from "react";
import { Offcanvas } from "react-bootstrap";
import { GiHamburgerMenu } from "react-icons/gi";
import { links } from "../helper/helper";
import { usePathname } from "next/navigation";
function SideNav() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const pathname = usePathname();

  return (
    <div className="d-block d-lg-none">
      <button onClick={handleShow} className="main-btn">
        <GiHamburgerMenu />
      </button>
      <Offcanvas show={show} onHide={handleClose} placement={"end"}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Links</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {links.map((link, i) => (
            <Link
              href={link.to}
              key={i}
              className={pathname === link.to ? "active" : ""}
            >
              {link.txt}
            </Link>
          ))}
          <a href="/KHM-Work-prequalfications.pdf" download>
            Company Profile
          </a>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
}

export default SideNav;
