import { Button, Card } from "react-bootstrap";

function DishCard({ dish }) {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{dish.name}</Card.Title>
        <hr />
        <Card.Text>price: {dish.price}</Card.Text>
        <Card.Text>quantity: {dish.quantity}</Card.Text>
        <Button variant="primary">add to order</Button>
      </Card.Body>
    </Card>
  );
}

export default DishCard;
