import React from 'react';
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Signup from "./pages/signup/Signup";
import Intro from './pages/Intro';

import { BrowserRouter as Router, Routes, Route} from "react-router-dom";

const routes =(
  <Router>
    <Routes>
      <Route path="/signup" exact element={<Signup/>} />
      <Route path="/login" exact element={<Login/>} />
      <Route path="/dashboard" exact element={<Home/>} />
      <Route path="/" exact element={<Intro/>} />
    </Routes>
  </Router>
)


const App = () => {
  return (
    <div>
      {routes}
    </div>
  )
};

export default App;