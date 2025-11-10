import { Button, Card } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { IncDishQtyActionCreator} from "../redux/dishs/action";
import { ADDDISHTOORDER, addDishToOrderActionCreator } from "../redux/orders/action";
import { toast } from "react-toastify";

function DishCard({ dish }) {

const dispatch=useDispatch()

  function handleAddQuantity(){
    var qty= Number(prompt("add quantity"))
    dispatch(IncDishQtyActionCreator(dish,qty))
  }
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{dish.name}</Card.Title>
        <hr />
        <Card.Text>price: {dish.price}</Card.Text>
        <Card.Text>quantity: {dish.quantity}</Card.Text>
        <Button variant="primary" onClick={function(){
          dispatch(addDishToOrderActionCreator(dish))
          toast.success('added to order')
        }}>add to order</Button>
        <Button variant="info" onClick={handleAddQuantity}>add quantity</Button>
      </Card.Body>
    </Card>
  );
}

export default DishCard;
