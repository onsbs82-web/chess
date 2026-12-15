let draggedPiece = null;

// 1. Start holding the piece
document.addEventListener('mousedown', (e) => {
  if (e.target.classList.contains('piece')) {
    e.preventDefault(); // Stops default browser ghost-drag
    draggedPiece = e.target;
    draggedPiece.classList.add('dragging');
    movePieceToCursor(e);
    const currentSquare = e.target.parentElement; // Gets the .square div
    const nextSquare = currentSquare.nextElementSibling; // Gets the square to the right

    if (nextSquare) {
      nextSquare.style.background = "blue";
    }
  }
});

// 2. Follow the cursor while holding
document.addEventListener('mousemove', (e) => {
  if (draggedPiece) {
    movePieceToCursor(e);
  }
});

// 3. Release the piece
document.addEventListener('mouseup', () => {
  if (draggedPiece) {
    draggedPiece.classList.remove('dragging');
    draggedPiece.style.left = '';
    draggedPiece.style.top = '';
    draggedPiece = null;
  }
});

// Helper function to center the image on the mouse pointer
function movePieceToCursor(e) {
  const halfWidth = draggedPiece.offsetWidth / 2;
  const halfHeight = draggedPiece.offsetHeight / 2;
  draggedPiece.style.left = `${e.clientX - halfWidth}px`;
  draggedPiece.style.top = `${e.clientY - halfHeight}px`;
}



function getSquare(row, col) {
  if (row < 0 || row > 7 || col < 0 || col > 7) return null;
  return document.querySelector(`.square[data-row="${row}"][data-col="${col}"]`);
}

function clearHighlights() {
  document.querySelectorAll('.square.highlight').forEach(sq => {
    sq.classList.remove('highlight');
  });
}
