import Image from "next/image";
import { Container } from "react-bootstrap";
import Slider from "react-slick";

function CustomCarousel({ arr, count, small }: any) {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: count,
    slidesToScroll: 1,
    autoplay: true,
    speed: 700,
    autoplaySpeed: 3500,
    cssEase: "ease-in-out",
    arrows: false,
    pauseOnHover: true
  };

  return (
    <section className={`home-projects ${small ? "small-slider" : ""}`}>
      <Container>
        {!small && (
          <div className="section-heading">
            <span>OUR COLLECTION</span>
            <h2>Discover Our Sofas</h2>
            <p>
              Explore our collection of stylish and comfortable sofas, designed
              to bring elegance and comfort to every home.
            </p>
          </div>
        )}

        <div className="slider-container">
          <Slider {...settings} className="my-slide">
            {arr.map((img: string, index: number) => (
              <div className="project-slide" key={img}>
                <div className="project-image">
                  <Image
                    src={img}
                    alt={`Sofa collection ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 1100px"
                  />

                  <div className="project-overlay">
                    <span>SOFA COLLECTION</span>
                    <h3>Comfort Meets Style</h3>
                    <p>Quality • Comfort • Elegance</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </Container>
    </section>
  );
}

export default CustomCarousel;
