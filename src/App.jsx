import { useState } from 'react'
import './App.css'
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import FoodDetail from './components/Foods/FoodDetail';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Foods from "./data/Foods";
import Carts from "./data/Cart"; //data
import Cart from "./data/Cart"; //components


function App() {
  const [foods, setFoods] = useState(Foods);
  const [carts, setCarts] = useState(Carts);
  const addToCart = (food, value) => {
    console.log(food);
    const cartItem = carts.find((item) => item.id == food.id);
    if (cartItem) {
      setCarts(
        carts.map((item) =>
          item.id == food.id
            ? { ...item, quantity: (item.quantity += value) }
            : item
        )
      );
    } else {
      setCarts([...carts, { ...food, quantity: parseInt(value) }]);
    }
  };
  return (
    <>
      <div>
        <Router>
          <Header></Header>
          <Routes>
            <Route path="/" element={<Home foods={foods}
              addToCart={addToCart}></Home>}></Route>
            <Route
              path="/foods/:id"
              element={<FoodDetail foods={foods} addToCart={addToCart} />}></Route>
            <Route path="cart" element={<Cart carts={carts} setCarts={setCarts} />} />
          </Routes>
          <Footer></Footer>
        </Router>
      </div>
    </>
  )
}

export default App
