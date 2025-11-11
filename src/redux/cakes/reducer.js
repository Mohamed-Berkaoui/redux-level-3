import { ADDCAKE, DECCAKEQUANTITY, INCCAKEQUANTITY } from "./types";

const initVal = [
  { id: 1, name: "cheesecake", flavor: "choclate", price: 5, quantity: 5 },
  { id: 2, name: "capcake", flavor: "choclate", price: 3, quantity: 10 },
];
function cakeReducer(state = initVal, action) {
  switch (action.type) {
    case ADDCAKE:
      return [...state, action.payload];
    case DECCAKEQUANTITY:
      return state.map((cake) =>
        cake.id == action.payload.id
          ? cake.quantity > 0
            ? { ...cake, quantity: cake.quantity - action.value }
            : cake
          : cake
      );
    case INCCAKEQUANTITY:
      return state.map((cake) =>
        cake.id == action.payload.id
          ? { ...cake, quantity: cake.quantity + action.value}
          : cake
      );
    
  }

  return state;
}

export default cakeReducer;
