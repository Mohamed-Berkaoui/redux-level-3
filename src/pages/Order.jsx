import React from "react";
import { Table } from "react-bootstrap";
import { useSelector } from "react-redux";

function Order() {
  const order = useSelector((state) => state.order);
  return (
    <div className="d-flex">
      <div>
        <h2>dishs</h2>
        <table border={2} width={500}>
          <tr>
            <th>dishid</th>
            <th>name</th>
            <th>qunatity</th>
          </tr>
          {order.dishs.map((item) => (
            <tr>
              <td>{item.dish.id}</td>
              <td>{item.dish.name}</td>
              <td>{item.qty}</td>
            </tr>
          ))}
        </table>
      </div>
      <hr />
      <div>
        <h2>cakes</h2>
        <table border={2} width={500}>
          <tr>
            <th>dishid</th>
            <th>name</th>
            <th>qunatity</th>
          </tr>
          {order.cakes.map((item) => (
            <tr>
              <td>{item.cake.id}</td>
              <td>{item.cake.name}</td>
              <td>{item.qty}</td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
}

export default Order;
