
import React from "react";
import sidebar from "../src/assets/sidebar.png";
import CardForm from "./components/CardForm";
import CardFront from "./components/CardFront";
import CardBack from "./components/CardBack";
import mobile from "../src/assets/mobile.png";


const App = () => {
 return (
 <div className="relative min-h-screen flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-10 font-['Space Grotesk']">
  <img
    src={sidebar}
    alt="Sidebar" 
    className="hidden md:block"
  />
  <img
    src={mobile}
    alt="mobile"
    className="block md:hidden w-full object-cover"
  />
    <CardFront />
    <CardBack />
    <CardForm />
</div>

);

};

export default App;


/*
<div className="relative min-h-screen flex flex-col md:flex-row font-['Space Grotesk']">
  <img
    src={sidebar}
    alt="Sidebar"
    
  />
  <CardFront />
  <CardBack />
  <CardForm />
</div>
*/