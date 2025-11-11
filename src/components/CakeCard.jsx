import React from 'react'
import { Button, Card } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { IncCakeQtyActionCreator } from '../redux/cakes/action'
import { addCakeToOrderActionCreator } from '../redux/order/action'
import { toast } from 'react-toastify'

function CakeCard({cake}) {
  
const dispatch=useDispatch()

  function handleAddQuantity(){
    var qty= Number(prompt("add quantity"))
    dispatch(IncCakeQtyActionCreator(cake,qty))
  }
  return (
        <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{cake.name}</Card.Title>
        <Card.Text>flavor: {cake.flavor}</Card.Text>
        <hr />
        <Card.Text>price: {cake.price}</Card.Text>
        <Card.Text>quantity: {cake.quantity}</Card.Text>

        <Button variant="primary" onClick={()=>{
          
          dispatch(addCakeToOrderActionCreator(cake))
          toast.success('cake added to order')
        }}>add to order</Button>
        <Button variant="info" onClick={handleAddQuantity}>add quantity</Button>

      </Card.Body>
    </Card>
  )
}

export default CakeCard