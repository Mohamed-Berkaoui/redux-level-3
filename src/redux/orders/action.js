import { ADDNEWORDER, UPDATEORDERSTATUS } from "./type";

export function AddNewOrderActionCreator(param){
    return {type:ADDNEWORDER,payload:param}
}

export function UpdateOrderStatusActionCreator(param){
    return {type:UPDATEORDERSTATUS,payload:param}
}