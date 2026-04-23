import { useEffect, useState } from "react";
import slide_image_1 from "../assets/images/pullman1.png";
import slide_image_2 from "../assets/images/pullman2.png";
import slide_image_3 from "../assets/images/pullman3.png";
import slide_image_4 from "../assets/images/pullman4.png";
import slide_image_5 from "../assets/images/pullman5.png";
import slide_image_6 from "../assets/images/pullman6.png";
import slide_image_7 from "../assets/images/pullman7.png";

const imageSlider = [
  slide_image_1,
  slide_image_2,
  slide_image_3,
  slide_image_4,
  slide_image_5,
  slide_image_6,
  slide_image_7,
];
const ImagenSliderPullman = () => {
  const [image, setImage] = useState(imageSlider[0]);

  useEffect(() => {
    let currentIndex = 0;

    const change = () => {
      currentIndex = (currentIndex + 1) % imageSlider.length;
      setImage(imageSlider[currentIndex]);
    };

    const interval = setInterval(change, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);
  return (
    <div className="h-full bg-cover">
          <img src={image} className="cover bg-center h-full w-full" />
        </div>
    // <div
    //   className=" bg-cover bg-top"
    //   style={{ backgroundImage: `url(${image})`, transition: "2s" }}
    // >
    //   <div className="h-[300px] md:h-[700px]"></div>
    // </div>
  );
};

export default ImagenSliderPullman;
