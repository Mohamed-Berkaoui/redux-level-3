import { Provider } from "react-redux";
import "./App.css";
import Home from "./pages/Home";
import store from "./redux/store";
import { Route, Routes } from "react-router";
import Navigator from "./components/Navigator";
import AddDish from "./pages/AddDish";
import AddCake from "./pages/AddCake";
import Order from "./pages/Order";

function App() {
  return (
    <Provider store={store}>
      <Navigator />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-dish" element={<AddDish />} />
        <Route path="/add-cake" element={<AddCake />} />
        <Route path="/order" element={<Order />} />

      </Routes>
    </Provider>
  );
}

export default App;
