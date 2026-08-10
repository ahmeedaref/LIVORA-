"use client";
import { IoIosArrowUp } from "react-icons/io";

function ScrollToTop() {
  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return <IoIosArrowUp size={25} className="top" onClick={goTop} />;
}

export default ScrollToTop;
