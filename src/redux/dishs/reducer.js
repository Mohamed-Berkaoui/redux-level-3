import { ADDDISH, DECDISHQUANTITY, INCDISHQUANTITY } from "./types";

const initVal = [
  { id: 1, name: "pasta carbonara", quantity: 20, price: 10 },
  { id: 2, name: "pizza", quantity: 30, price: 15 },
];
function dishReducer(state = initVal, action) {
  switch (action.type) {
    case ADDDISH:
      return [...state, action.payload];
    case DECDISHQUANTITY:
      return state.map((dish) =>
        dish.id == action.payload.id
          ? dish.quantity > 0
            ? { ...dish, quantity: dish.quantity - action.value }
            : dish
          : dish
      );
    case INCDISHQUANTITY:
      return state.map((dish) =>
        dish.id == action.payload.id
          ? { ...dish, quantity: dish.quantity + action.value }
          : dish
      );
  }

  return state;
}

export default dishReducer;
