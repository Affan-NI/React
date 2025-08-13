import "./App.css"

// import ProductTab from "./01passStringAndNumber.jsx";

// import ProductTab from "./02passArrayAndObject.jsx"; 

// import ProductTab from "./03renderingArray";

// import ProductTab from "./04conditional.jsx";

import ProductTab from "./05DynamicStyle";

import Hellow from "./06Activity";
import HellowUser from "./06Activity";

function App() {
  return (
    <>
    <ProductTab/>
    <HellowUser UserName="Affan" textColor="red"/>
    <HellowUser UserName="Abdullah" textColor="green"/>
    </>
  );
}
export default App
