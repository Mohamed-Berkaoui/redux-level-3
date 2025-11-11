import { useDispatch } from "react-redux";
import { addDishActionCreator } from "../redux/dishs/action";

function AddDish() {
  const dispatch = useDispatch();

  function handleAddDish(event) {
    event.preventDefault();
    const newDish = {
      name: event.target.name.value,
      price: event.target.price.value,
      quantity: +event.target.quantity.value,
      id: Math.floor(Math.random() * 200000),
    };

    dispatch(addDishActionCreator(newDish));
  }

  return (
    <div>
      <form action=" " className="add-form" onSubmit={handleAddDish}>
        <input type="text" name="name" placeholder="name" />
        <input type="text" name="price" placeholder="price" />
        <input type="text" name="quantity" placeholder="quantity" />
        <button>add</button>
      </form>
    </div>
  );
}

export default AddDish;
