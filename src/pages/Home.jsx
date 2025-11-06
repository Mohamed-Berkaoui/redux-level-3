import Home_CakesList from "../components/Home_CakesList"
import Home_DishsList from "../components/Home_DishsList"
import Home_FormOrder from "../components/Home_FormOrder"

function Home() {

  return (
    <div>
        <Home_DishsList/>
        <Home_CakesList/>
        {/* <Home_FormOrder/> */}
    </div>
  )
}

export default Home