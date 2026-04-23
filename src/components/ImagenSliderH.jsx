import { useEffect, useState } from "react";
import slide_image_1 from "../assets/images/F.png";
import slide_image_2 from "../assets/images/A.png";

const imageSlider = [slide_image_1, slide_image_2];

const ImagenSliderH = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % imageSlider.length);
        setFade(true);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <img
      src={imageSlider[currentIndex]}
      alt=""
      className="w-full h-full object-cover"
      style={{
        transition: "opacity 0.5s ease-in-out",
        opacity: fade ? 1 : 0,
        imageRendering: "auto",
      }}
    />
  );
};

export default ImagenSliderH;
