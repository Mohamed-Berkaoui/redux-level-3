import { Button, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { AddNewOrderActionCreator } from "../redux/orders/action";
import {
  removeCakeFromOrderActionCreator,
  removeDishFromOrderActionCreator,
  resetOrderActionCreator,
} from "../redux/order/action";
import { decCakeQtyActionCreator } from "../redux/cakes/action";
import { decDishQtyActionCreator } from "../redux/dishs/action";
import { toast } from "react-toastify";

function Order() {
  const order = useSelector((state) => state.order);
  const dispatch = useDispatch();

  function handleAddOrder(event) {
    event.preventDefault();
    const newOrder = { ...order, cName: event.target.cName.value };
    let test = false;
    order.cakes.forEach((item) => {
      if (item.cake.quantity < item.qty) {
        toast.error(" check the quntity of " + item.cake.name);
        test = true;
      }
    });
    order.dishs.forEach((item) => {
      if (item.dish.quantity < item.qty) {
        toast.error(" check the quntity of " + item.dish.name);
        test = true;
      }
    });
    if (test) return;
    dispatch(AddNewOrderActionCreator(newOrder));
    dispatch(resetOrderActionCreator());
    order.cakes.forEach((item) => {
      dispatch(decCakeQtyActionCreator(item.cake, item.qty));
    });
    order.dishs.forEach((item) => {
      dispatch(decDishQtyActionCreator(item.dish, item.qty));
    });
    toast.success ('order submited')
  }
  return (
    <div>
      <div className="d-flex justify-content-around">
        <div className="w-1-2">
          <h2>dishs</h2>
          <table border={2} width={"100%"}>
            <tr>
              <th>dishid</th>
              <th>name</th>
              <th>qunatity</th>
              <th>remove </th>
            </tr>
            {order.dishs.map((item) => (
              <tr>
                <td>{item.dish.id}</td>
                <td>{item.dish.name}</td>
                <td>{item.qty}</td>
                <td>
                  <Button
                    onClick={() =>
                      dispatch(removeDishFromOrderActionCreator(item.dish))
                    }
                  >
                    remove
                  </Button>
                </td>
              </tr>
            ))}
          </table>
        </div>
        <hr />
        <div className="w-1-2">
          <h2>cakes</h2>
          <table border={2} width={"100%"}>
            <tr>
              <th>dishid</th>
              <th>name</th>
              <th>qunatity</th>
              <th>remove</th>
            </tr>
            {order.cakes.map((item) => (
              <tr>
                <td>{item.cake.id}</td>
                <td>{item.cake.name}</td>
                <td>{item.qty}</td>
                <td>
                  <Button
                    onClick={() =>
                      dispatch(removeCakeFromOrderActionCreator(item.cake))
                    }
                  >
                    remove
                  </Button>
                </td>
              </tr>
            ))}
          </table>
        </div>
      </div>

      <Form action="" className="order-form" onSubmit={handleAddOrder}>
        <Form.Control type="text" name="cName" />
        <Button type="submit">submit order</Button>
      </Form>
    </div>
  );
}

export default Order;
