import { useState } from "react";
import { genTicket, Sum } from "./04helper";
import Ticket from "./02Ticket";
import Button from "./05button";

export default function Lottery ({n=3, winCondition}){
    let[ticket, setTicket]=useState(genTicket(n));
    let isWinning=winCondition(ticket);

    let buyTicket =()=>{
        setTicket(genTicket(n))
    }
    
    return(
        <div>
             <h1>Lottery Game!</h1>
             <Ticket ticket={ticket} />
             <br />
             <Button action={buyTicket} />
             <h3>{isWinning && "Congratulations, you won!"}</h3>
        </div>  
    );
}