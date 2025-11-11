import { useDispatch } from "react-redux";

function AddCake() {
  const dispatch = useDispatch();

  function handleAddCake(event) {
    event.preventDefault();
    const newCake = {
      name: event.target.name.value,
      flavor: event.target.flavor.value,
      price: event.target.price.value,
      quantity: +event.target.quantity.value,
      id: Math.floor(Math.random() * 200000),
    };

    dispatch({ type: "ADDCAKE", payload: newCake });
  }

  return (
    <div>
      <h1>add cake</h1>
      <form action=" " className="add-form" onSubmit={handleAddCake}>
        <input type="text" name="name" placeholder="name" />
        <input type="text" name="price" placeholder="price" />
        <input type="text" name="flavor" placeholder="flavor" />
        <input type="text" name="quantity" placeholder="quantity" />
        <button>add</button>
      </form>
    </div>
  );
}

export default AddCake;
