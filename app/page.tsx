"use client";
import CustomCarousel from "./components/Carousel";
import CustomCards from "./components/CustomCard";
import { mainCarouselImgs } from "./helper/helper";
import Header from "./components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <div className="custom-height">
        <CustomCarousel arr={mainCarouselImgs} count={1} small={false} />
        <CustomCards />
      </div>
    </>
  );
}
