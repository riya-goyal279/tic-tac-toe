import "./styles.css";
import TicTacToe from "./Components/TicTacToe";

export default function App() {
  return (
    <div className="App">
      <TicTacToe size={4} />
    </div>
  );
}
