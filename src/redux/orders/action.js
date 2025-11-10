export const ADDDISHTOORDER="ADDDISHTOORDER"
export const REMOVEDISHFROMORDER="REMOVEDISHFROMORDER"

export const ADDCAKETOORDER="ADDCAKETOORDER"
export const REMOVECAKEFROMORDER="REMOVECAKEFROMORDER"


export function addDishToOrderActionCreator(param){
    return {type:ADDDISHTOORDER,payload:param}
}
export function addCakeToOrderActionCreator(param){
    return {type:ADDCAKETOORDER,payload:param}
}