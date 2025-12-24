import { useState } from "react";
import tshirt1 from "../../assets/tshirt-3.png";
import tshirt2 from "../../assets/tshirt-1.png";
import tshirt3 from "../../assets/tshirt-2.png";

export default function ProductGallery() {
    const images = [tshirt1, tshirt2, tshirt3];
    const [activeImage, setActiveImage] = useState(images[0]);

    return (
        <div className="flex gap-4">
            <div className="flex flex-col gap-3">
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        onClick={() => setActiveImage(img)}
                        className={`w-40 h-40 rounded-xl border object-cover cursor-pointer
              ${activeImage === img ? "border-black" : "border-gray-300"}
            `}
                        alt={`tshirt-${index + 1}`}
                    />
                ))}
            </div>

            <div className="flex-4 bg-neutral-100 rounded-2xl p-6 flex items-center justify-center">
                <img
                    src={tshirt1}
                    className="w-full h-[420px] object-contain"
                    alt="product"
                />
            </div>
        </div>
    );
}
