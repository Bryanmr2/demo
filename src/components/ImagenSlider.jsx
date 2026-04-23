import { useEffect, useState } from "react";
import slide_image_1 from "../assets/images/img_1.jpeg";
import slide_image_2 from "../assets/images/img_2.jpeg";
import slide_image_3 from "../assets/images/img_3.jpeg";
import slide_image_4 from "../assets/images/img_4.jpeg";
import slide_image_5 from "../assets/images/img_5.jpeg";
import slide_image_6 from "../assets/images/img_6.jpeg";

const imageSlider = [
  slide_image_1,
  slide_image_2,
  slide_image_3,
  slide_image_4,
  slide_image_5,
  slide_image_6,
];
const ImagenSlider = () => {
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
    <div className="video">
          <img src={image} className="cover bg-center " />
        </div>
    // <div
    //   className=" bg-cover bg-top"
    //   style={{ backgroundImage: `url(${image})`, transition: "2s" }}
    // >
    //   <div className="h-[300px] md:h-[700px]"></div>
    // </div>
  );
};

export default ImagenSlider;
