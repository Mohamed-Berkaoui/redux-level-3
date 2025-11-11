import {
  ADDCAKETOORDER,
  ADDDISHTOORDER,
  REMOVECAKEFROMORDER,
  REMOVEDISHFROMORDER,
  RESETORDER,
} from "./action";

const initVal = { dishs: [], cakes: [] };

function orderReducer(state = initVal, action) {
  switch (action.type) {
    case ADDDISHTOORDER: {
      return {
        ...state,
        dishs: !state.dishs.find((item) => action.payload.id == item.dish.id)
          ? [...state.dishs, { dish: action.payload, qty: 1 }]
          : state.dishs.map((item) =>
              item.dish.id == action.payload.id
                ? { ...item, qty: item.qty + 1 }
                : item
            ),
      };
    }
    case REMOVEDISHFROMORDER: {
      return {
        ...state,
        dishs: state.dishs.filter((item) => item.dish.id != action.payload.id),
      };
    }
    case ADDCAKETOORDER: {
      return {
        ...state,
        cakes: !state.cakes.find((item) => action.payload.id == item.cake.id)
          ? [...state.cakes, { cake: action.payload, qty: 1 }]
          : state.cakes.map((item) =>
              item.cake.id == action.payload.id
                ? { ...item, qty: item.qty + 1 }
                : item
            ),
      };
    }
    case REMOVECAKEFROMORDER: {
      return {
        ...state,
        cakes: state.cakes.filter((item) => item.cake.id != action.payload.id),
      };
    }
    case RESETORDER: {
      return initVal;
    }
  }

  return state;
}
export default orderReducer;
