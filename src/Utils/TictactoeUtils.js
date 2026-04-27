export function initialValue(size) {
  return Array.from({ length: size }, () => Array(size).fill(null));
}

export function checkWinner(board, size) {
  for (let i = 0; i < size; i++) {
    const symbol = board[i][0];
    if (!symbol) continue;
    let isWin = true;
    for (let j = 0; j < size; j++) {
      if (board[i][j] !== symbol) {
        isWin = false;
        break;
      }
    }
    if (isWin) return symbol;
  }

  for (let j = 0; j < size; j++) {
    const symbol = board[0][j];
    if (!symbol) continue;
    let isWin = true;
    for (let i = 0; i < size; i++) {
      if (board[i][j] !== symbol) {
        isWin = false;
        break;
      }
    }
    if (isWin) return symbol;
  }

  let isWin = true;

  if (board[0][0]) {
    for (let i = 1; i < size; i++) {
      if (board[i][i] !== board[0][0]) {
        isWin = false;
        break;
      }
    }
    if (isWin) return board[0][0];
  }

  isWin = true;
  if (board[0][size - 1]) {
    for (let i = 1; i < size; i++) {
      if (board[i][size - 1 - i] !== board[0][size - 1]) {
        isWin = false;
        break;
      }
    }
    if (isWin) return board[0][size - 1];
  }

  return null;
}
