import { ADDNEWORDER, UPDATEORDERSTATUS } from "./type";

const initVal = [];

function ordersReducer(state = initVal, action) {
  switch (action.type) {
    case ADDNEWORDER:
      return [
        ...state,
        {
          ...action.payload,
          id: Math.floor(Math.random() * 100000),
          isDone: false,
        },
      ];
    case UPDATEORDERSTATUS:
      return state.map((item) =>
        item.id == action.payload.id ? { ...item, isDone: true } : item
      );
  }

  return state;
}

export default ordersReducer