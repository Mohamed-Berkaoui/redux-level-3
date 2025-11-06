import React from "react";
import { Button, Form, Table } from "react-bootstrap";

function Home_FormOrder() {
  const fakeData = {
    dishs: [{ id: 2, qty: 1, name: "pizza" }],
    cakes: [{ id: 2, name: "capcake", qty: 2 }],
  };
  return (
    <div>
      <div className="order">
        <h2>total order:</h2>
        <Table border={2} className="m-4">
          <tr>
            <td  className=" d-flex justify-content-center border-2">
              <ul>
                <li>
                  <h3>dishs</h3>
                </li>
                {fakeData.dishs.map((dish) => (
                  <li key={dish.id}>
                    <h4>
                      {dish.name} <span>qty : {dish.qty}</span>
                    </h4>
                  </li>
                ))}
              </ul>
            </td>
            <td className=""> <ul>
            <li>
              <h3>cakes</h3>
            </li>
            {fakeData.cakes.map((cake) => (
              <li key={cake.id}>
                <h4>
                  {cake.name} <span>qty : {cake.qty}</span>
                </h4>
              </li>
            ))}
          </ul></td>
          </tr>
         
          <tr colspan="2"><h2>total price</h2> </tr>
        </Table>
      </div>
      <Form action="" className="form">
        <Form.Control type="text" placeholder=" client-name" />
        <Button>order now</Button>
      </Form>
    </div>
  );
}

export default Home_FormOrder;
