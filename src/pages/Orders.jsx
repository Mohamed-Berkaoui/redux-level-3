import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { UpdateOrderStatusActionCreator } from "../redux/orders/action";

function Orders() {
  const orders = useSelector((state) => state.orders);
const dispatch=useDispatch()
function handleUpdateStatus(item){
   return function(){
     dispatch(UpdateOrderStatusActionCreator(item))
   }
}

  return (
    <div style={{padding:"30px"}}>
      {orders.map((item) => (
        <div style={{ border: "2px solid black" }}>
          <h4>cakes: {JSON.stringify(item.cakes)}</h4>
          <hr />
          <h4>dishs:  {JSON.stringify(item.dishs)}</h4>
          <hr />
          <h4> castumer name:  {JSON.stringify(item.cName)}</h4>
          <hr />
          <h4> isdone : {JSON.stringify(item.isDone)}</h4>



          <button onClick={handleUpdateStatus(item)}> update status</button>
        </div>
      ))}
    </div>
  );
}

export default Orders;
