import { createStore, combineReducers } from "redux";
import dishReducer from "./dishs/reducer";
import cakeReducer from "./cakes/reducer";

const rootReducer = combineReducers({ dishs: dishReducer, 
    cakes: cakeReducer });

const store = createStore(rootReducer);

export default store;
