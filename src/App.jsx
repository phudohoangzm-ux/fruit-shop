import { useState } from 'react'
import './App.css'
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import FoodDetail from './components/Foods/FoodDetail';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Foods from "./data/Foods";

function App() {
  const [foods, setFoods] = useState(Foods)
  return (
    <>
      <div>
        <Router>
          <Header></Header>
          <Routes>
            <Route path="/" element={<Home foods={foods}></Home>}></Route>
            <Route path="/foods/:id" element={<FoodDetail foods={foods}/>}></Route>
          </Routes>
          
        </Router>
      </div>
    </>
  )
}

export default App
