const chessboard = document.getElementById('chessboard');
const boardSize = 8;

const initialBoard = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

const pieceSymbols = {
    'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚', 'p': '♟',
    'R': '♖', 'N': '♘', 'B': '♗', 'Q': '♕', 'K': '♔', 'P': '♙'
};

let selectedPiece = null;
let selectedSquare = null;

function createBoard() {
    for (let row = 0; row < boardSize; row++) {
        for (let col = 0; col < boardSize; col++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.classList.add((row + col) % 2 === 0 ? 'white' : 'black');
            square.dataset.row = row;
            square.dataset.col = col;

            const piece = initialBoard[row][col];
            if (piece) {
                const pieceElement = document.createElement('span');
                pieceElement.classList.add('piece');
                pieceElement.textContent = pieceSymbols[piece];
                pieceElement.dataset.piece = piece;
                square.appendChild(pieceElement);
            }

            square.addEventListener('click', () => onSquareClick(square));
            chessboard.appendChild(square);
        }
    }
}

function onSquareClick(square) {
    if (selectedPiece) {
        // Move piece
        const targetSquare = square;
        if (targetSquare.firstChild) {
            targetSquare.removeChild(targetSquare.firstChild);
        }
        targetSquare.appendChild(selectedPiece);
        selectedPiece = null;
        selectedSquare.classList.remove('selected');
        selectedSquare = null;
    } else if (square.firstChild) {
        // Select piece
        selectedPiece = square.firstChild;
        selectedSquare = square;
        square.classList.add('selected');
    }
}

createBoard();