import { useSelector } from "react-redux";
import DishCard from "./DishCard";

function Home_DishsList() {
    const data=useSelector((state)=>state.dishs) 

  return (
    <div className="border-2 border border-dark m-4 p-2 ">
        <h2>dishs</h2>
      <div className="dishs-container">
        {data.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}

export default Home_DishsList;
