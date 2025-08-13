import "./App.css"



import Title from "./01Title.jsx";
// import {Title} from "./Title.jsx"  //use when we use nemed export style.
import Mul from "./02JSlogic.jsx";
import ProductTab from "./04ProductTab.jsx";

function Description(){
  return <h3>I am the Description!</h3>
}

// //1
// function App() {
//   return <h1>Hellow World!</h1>;
// }

// //2
// function App() {
//   return <Title></Title>;
// }
// //or
// function App() {
//   return <Title/>;
// }

// //03
// function App() {
//   return (
//   <div id="mainbox">
//     <h1>This is my app component</h1>
//     <Title/>
//     <Description/>
//     <Title/>
//     <Description/>
//   </div>
//   );
// }
////or
// react fragment
function App() {
  return (
  <>
    {/* <h1>This is my app component</h1> */}
    <Title/>
    <Description/>
    <Mul/>
    <ProductTab/>
  </>
  );
}
export default App
