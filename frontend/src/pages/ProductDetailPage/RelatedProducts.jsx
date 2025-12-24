import Frames1 from "../../assets/Frame 31.png";
import Frames2 from "../../assets/Frame 33.png";
import Frames3 from "../../assets/Frame 34.png";
import Frames4 from "../../assets/Frame 38.png";

export default function RelatedProducts() {
    const products = [
        { id: 1, img: Frames1 },
        { id: 2, img: Frames2 },
        { id: 3, img: Frames3 },
        { id: 4, img: Frames4 },
    ];

    return (
        <div className="mt-20">
            <h2 className="text-3xl font-bold text-center mb-10">
                YOU MIGHT ALSO LIKE
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {products.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-xl p-4 bg-stone-100"
                    >
                        <img
                            src={item.img}
                            alt="Product"
                            className="h-40 mx-auto mb-3"
                        />
                        <h4 className="font-medium text-sm">Graphic T-Shirt</h4>
                        <p className="text-yellow-400">★★★★★ <span className="text-gray-500">4.8/5</span> </p>
                        <p className="text-sm">$120</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
