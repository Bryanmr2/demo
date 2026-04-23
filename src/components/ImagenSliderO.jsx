import { useEffect, useState } from "react";
import slide_image_1 from "../assets/images/ob_1.jpeg";
import slide_image_2 from "../assets/images/ob_2.jpeg";
import slide_image_3 from "../assets/images/ob_3.jpeg";
import slide_image_4 from "../assets/images/ob_4.jpeg";
import slide_image_5 from "../assets/images/ob_5.jpeg";
import slide_image_6 from "../assets/images/ob_6.jpeg";

const imageSlider = [
  slide_image_1,
  slide_image_2,
  slide_image_3,
  slide_image_4,
  slide_image_5,
  slide_image_6,
];

const imageSliderO = () => {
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

export default imageSliderO;
