import { useDispatch } from "react-redux";
import { incrementQty, decrementQty, removeItem } from "../features/cart/cartReducer";
import vector from "../assets/vector1.png";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 gap-4">
      {/* Left: Image + Info */}
      <div className="flex items-start gap-4">
        <img src={item.img} alt="" className="w-24 h-24 object-cover" />
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-sm text-gray-500">Size: {item.size}</p>
          <p className="text-sm text-gray-500">Color: {item.color}</p>
          <p className="font-bold mt-1">${item.price}</p>
        </div>
      </div>

      {/* Right: Delete + Quantity */}
      <div className="flex flex-col justify-between h-full gap-10">
        {/* Delete Icon */}
        <button
          onClick={() => dispatch(removeItem(item.id))}
          className="self-end"
        >
          <img src={vector} alt="" />
        </button>

        {/* Quantity controls */}
        <div className="flex items-center rounded-3xl gap-4 mt-2 bg-gray-200 px-2">
          <button onClick={() => dispatch(decrementQty(item.id))}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;