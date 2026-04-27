import Board from "./Board";
import { useState, useRef } from "react";
import { initialValue, checkWinner } from "../Utils/TictactoeUtils";

const TicTacToe = ({ size = 3 }) => {
  const [board, setBoard] = useState(() => initialValue(size));
  const [xTurn, setXTurn] = useState(false);
  const [winner, setWinner] = useState(null);
  const [draw, setDraw] = useState(false);
  const count = useRef(size * size);

  const message = draw
    ? "Draw!!!"
    : winner
    ? `Winner: ${winner}`
    : xTurn
    ? "X's Turn"
    : "O's Turn";

  function handleClick(rowIndex, colIndex) {
    if (board[rowIndex][colIndex] || winner) return;
    count.current--;

    setBoard((prev) => {
      const newBoard = prev.map((row) => [...row]);
      newBoard[rowIndex][colIndex] = xTurn ? "X" : "O";

      const winner = checkWinner(newBoard, size);
      if (winner) setWinner(winner);
      else if (count.current === 0) setDraw(true);

      return newBoard;
    });
    setXTurn((prev) => !prev);
  }

  function resetBoard() {
    setBoard(initialValue(size));
    setXTurn(false);
    setWinner(null);
    setDraw(false);
    count.current = size * size;
  }

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>
      <Board board={board} handleClick={handleClick} />
      <p className="message">{message}</p>
      <button className="reset-btn" onClick={resetBoard}>
        RESET
      </button>
    </div>
  );
};

export default TicTacToe;
