import { createStore, combineReducers, applyMiddleware } from "redux";
import dishReducer from "./dishs/reducer";
import cakeReducer from "./cakes/reducer";
import orderReducer from "./order/reducer";
import logger from "redux-logger";
import ordersReducer from "./orders/reducer";

const rootReducer = combineReducers({
  dishs: dishReducer,
  cakes: cakeReducer,
  order: orderReducer,
  orders: ordersReducer,
});

const store = createStore(rootReducer, applyMiddleware(logger));

export default store;
