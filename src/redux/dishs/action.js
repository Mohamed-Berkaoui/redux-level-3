import { ADDDISH, DECDISHQUANTITY, INCDISHQUANTITY } from "./types"

export function addDishActionCreator(param){
    return{ type: ADDDISH, payload: param }
}

export function decDishQtyActionCreator(param,qty){
    return{ type: DECDISHQUANTITY, payload: param,value:qty }
}

export function IncDishQtyActionCreator(param,qty){
    return{ type: INCDISHQUANTITY, payload: param,value:qty }
}