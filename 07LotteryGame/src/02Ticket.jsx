import TicketNum from "./01TicketNum";
import "./02Ticket.css";

export default function Ticket({ticket}) {
    return (
        <div className="Ticket">
            <p>Ticket</p>
            {/* <TicketNum num={ticket[0]} />
            <TicketNum num={ticket[1]} /> */}
            {/* or */}
            {ticket.map((num, idx)=>
                <TicketNum num={num} key={idx} />
            )}
        </div>
    );
}