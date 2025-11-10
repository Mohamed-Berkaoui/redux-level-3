import { createStore, combineReducers ,applyMiddleware} from "redux";
import dishReducer from "./dishs/reducer";
import cakeReducer from "./cakes/reducer";
import orderReducer from "./orders/reducer";
import logger from 'redux-logger'

const rootReducer = combineReducers({ dishs: dishReducer, 
    cakes: cakeReducer,order:orderReducer });

const store = createStore(rootReducer,applyMiddleware(logger));

export default store;
