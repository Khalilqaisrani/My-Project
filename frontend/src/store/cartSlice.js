const INCREASE_QTY = "INCREASE_QTY";
const DECREASE_QTY = "DECREASE_QTY";
const SELECT_SIZE = "SELECT_SIZE";
const ADD_TO_CART = "ADD_TO_CART";

const initialState = {
    qty: 1,
    selectedSize: "Large",
    items: [],
};

export default function cartReducer(state = initialState, action) {
    switch (action.type) {
        case INCREASE_QTY:
            return { ...state, qty: state.qty + 1 };

        case DECREASE_QTY:
            return { ...state, qty: state.qty > 1 ? state.qty - 1 : 1 };

        case SELECT_SIZE:
            return { ...state, selectedSize: action.payload };

        case ADD_TO_CART:
            return {
                ...state,
                items: [...state.items, { qty: state.qty, size: state.selectedSize }],
            };

        default:
            return state;
    }
}

export const increaseQty = () => ({ type: INCREASE_QTY });
export const decreaseQty = () => ({ type: DECREASE_QTY });
export const selectSize = (size) => ({
    type: SELECT_SIZE,
    payload: size,
});
export const addToCart = () => ({ type: ADD_TO_CART });
