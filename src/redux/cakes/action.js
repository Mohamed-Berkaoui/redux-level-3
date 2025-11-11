import { ADDCAKE, DECCAKEQUANTITY, INCCAKEQUANTITY } from "./types"

export function addCakeActionCreator(param){
    return{ type: ADDCAKE, payload: param }
}

export function decCakeQtyActionCreator(param,qty){
    return{ type: DECCAKEQUANTITY, payload: param,value:qty }
}

export function IncCakeQtyActionCreator(param,qty){
    return{ type: INCCAKEQUANTITY, payload: param,value:qty }
}