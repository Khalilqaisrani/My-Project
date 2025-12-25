
import { useDispatch } from "react-redux";
import { incrementQty,decrementQty,removeItem,} from "../../redux/reducer/cartReducer";
import vector from "../../assets/vector1.png";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col sm:flex-row justify-between p-4 gap-4 w-full">
      <div className="flex gap-4 w-full items-stretch"> 
        <img
          src={item.img}
          alt=""
          className="w-24 h-24 object-cover flex-shrink-0" />
        <div className="flex flex-col justify-between w-full h-24">
           <div className="flex justify-between items-start w-full">
            <h3 className="font-semibold">{item.name}</h3>
            <button onClick={() => dispatch(removeItem(item.id))}>
              <img src={vector} alt="" className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col justify-between h-full">
            <div>
              <p className="text-sm text-gray-500">Size: {item.size}</p>
              <p className="text-sm text-gray-500">Color: {item.color}</p>
            </div>
            <div className="flex justify-between items-center w-full mt-1">
              <p className="font-bold">${item.price}</p>
              <div className="flex items-center rounded-3xl gap-4 bg-gray-200 px-3 py-1">
                <button onClick={() => dispatch(decrementQty(item.id))}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartItem;



