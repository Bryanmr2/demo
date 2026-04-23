import { useEffect, useState } from "react";
import slide_image_1 from "../assets/images/sucursal.png";

const imageSlider = [slide_image_1];

const imageSliderS = () => {
  const [image, setImage] = useState(imageSlider[0]);

  useEffect(() => {
    let currentIndex = 0;
    const change = () => {
      currentIndex = (currentIndex + 1) % imageSlider.length;
      setImage(imageSlider[currentIndex]);
    };
    const interval = setInterval(change, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <img
      src={image}
      className="w-full h-full object-cover"
      style={{ transition: "opacity 2s" }}
    />
  );
};

export default imageSliderS;
