import type { Metadata } from "next";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/app.scss";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "LIVORA | Furniture & Sofa Collections",
  description:
    "Discover LIVORA furniture and sofa collections, designed to bring comfort, elegance, and timeless style to your home."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
