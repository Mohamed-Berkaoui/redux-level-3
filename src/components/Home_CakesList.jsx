import React from "react";
import CakeCard from "./CakeCard";
import { useSelector } from "react-redux";

function Home_CakesList() {
const cakes=useSelector(function(state){
    return state.cakes
})
  return (
    <div className="border-2 border border-dark m-4 p-2 ">
      <h2>cakes</h2>
      <div className="dishs-container">
        {cakes.map((cake) => (
          <CakeCard key={cake.id} cake={cake} />
        ))}
      </div>
    </div>
  );
}

export default Home_CakesList;
