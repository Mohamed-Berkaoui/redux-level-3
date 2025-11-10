import { ADDDISH, DECDISHQUANTITY, INCDISHQUANTITY } from "./types"

export function addDishActionCreator(param){
    return{ type: ADDDISH, payload: param }
}

export function decDishQtyActionCreator(param){
    return{ type: DECDISHQUANTITY, payload: param }
}

export function IncDishQtyActionCreator(param,qty){
    return{ type: INCDISHQUANTITY, payload: param,value:qty }
}