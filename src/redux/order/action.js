export const ADDDISHTOORDER = "ADDDISHTOORDER";
export const REMOVEDISHFROMORDER = "REMOVEDISHFROMORDER";

export const ADDCAKETOORDER = "ADDCAKETOORDER";
export const REMOVECAKEFROMORDER = "REMOVECAKEFROMORDER";

export const RESETORDER = "RESETORDER";

export function addDishToOrderActionCreator(param) {
  return { type: ADDDISHTOORDER, payload: param };
}
export function removeDishFromOrderActionCreator(param) {
  return { type: REMOVEDISHFROMORDER, payload: param };
}
export function addCakeToOrderActionCreator(param) {
  return { type: ADDCAKETOORDER, payload: param };
}

export function removeCakeFromOrderActionCreator(param) {
  return { type: REMOVECAKEFROMORDER, payload: param };
}
export function resetOrderActionCreator() {
  return { type: RESETORDER };
}
