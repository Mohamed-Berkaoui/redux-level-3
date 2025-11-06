import React from 'react'
import { Button, Card } from 'react-bootstrap'

function CakeCard({cake}) {
  return (
        <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{cake.name}</Card.Title>
        <Card.Text>flavor: {cake.flavor}</Card.Text>
        <hr />
        <Card.Text>price: {cake.price}</Card.Text>
        <Card.Text>quantity: {cake.quantity}</Card.Text>

        <Button variant="primary">add to order</Button>
      </Card.Body>
    </Card>
  )
}

export default CakeCard