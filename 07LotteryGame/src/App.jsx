import './App.css'
import Lottery from './03lottery'
import { Sum } from './04helper';

let winCondition = (ticket)=>{
  // condition for winnig-->

  // return Sum(ticket) === 15;
  // or
  // return ticket.every((num)=> num === ticket[0]);
  // or
  return ticket[0]===0;
}

function App() {
  return (
    <>
      <Lottery n={3} winCondition={winCondition} />
    </>
  )
}

export default App
