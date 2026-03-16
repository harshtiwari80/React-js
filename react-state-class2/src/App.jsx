import './App.css';
import LudoBoard from './LudoBoard';
import TodoList from './ToDoList';
import LotteryGame from './LotteryGame';
import TicketNum from './TicketNum';
import Ticket from './Ticket';
import { sum } from './helper';

function App() {
  let winCondition = (ticket) => {
    return ticket.every((num) => num === ticket[0]);
  };

  return (
    <>
      < LotteryGame n={3} winCondition={winCondition} />
    </>
  );
}

export default App;
