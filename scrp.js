let activePiece = null;
let isDragging = false;
let startX = 0;
let startY = 0;
const DRAG_THRESHOLD = 5;
let clickedPiece=null;

document.addEventListener('click', (e) => {
   if(clickedPiece!=null && e.target.parentElement.classList.contains("highlight") && e.target.classList.contains("piece") && e.target.dataset.color != clickedPiece.dataset.color ){
   let parentElement=e.target.parentElement
    e.target.remove
    parentElement.appendChild(clickedPiece)
  }
    if (e.target.classList.contains('piece')) {
    clickedPiece=e.target;
  }
  else if(!e.target.classList.contains('piece')){
  if(e.target.classList.contains("highlight")){
    e.target.appendChild(clickedPiece);
  }

  clickedPiece=null;
}
  if(!clickedPiece){
    clearHighlights() 
  }

})
// 1. Start holding (show valid moves immediately & prepare for drag)
document.addEventListener('mousedown', (e) => {
  if (e.target.classList.contains('piece')) {
    e.preventDefault();
    activePiece = e.target;
    startX = e.clientX;
    startY = e.clientY;
    isDragging = false;

    // Show valid squares as soon as you click or grab the piece
    handlePieceClick(activePiece);
  }
});

// 2. Follow the cursor once moved past 5px
document.addEventListener('mousemove', (e) => {
  if (!activePiece) return;

  if (!isDragging) {
    const dx = Math.abs(e.clientX - startX);
    const dy = Math.abs(e.clientY - startY);
    if (dx > DRAG_THRESHOLD || dy > DRAG_THRESHOLD) {
      isDragging = true;
      activePiece.classList.add('dragging');
    }
  }

  if (isDragging) {
    movePieceToCursor(e);
  }
});

// 3. Release the piece
document.addEventListener('mouseup', (a) => {
  if (!activePiece) return;

  if (isDragging) {
    activePiece.classList.remove('dragging');
    activePiece.style.left = '';
    activePiece.style.top = '';
    let elementUnderneath=document.elementFromPoint(a.clientX, a.clientY);

  if (elementUnderneath) {
      // Case A: Dropped directly on an empty highlighted square
      if (elementUnderneath.classList.contains("square") && elementUnderneath.classList.contains("highlight")) {
        elementUnderneath.appendChild(activePiece);
      }
      // Case B: Dropped on top of an enemy piece inside a highlighted square
      else if (
        elementUnderneath.classList.contains("piece") &&
        elementUnderneath.parentElement.classList.contains("highlight") &&
        elementUnderneath.dataset.color !== activePiece.dataset.color
      ) {
        const targetSquare = elementUnderneath.parentElement; // Save parent BEFORE removing!
        elementUnderneath.remove();
        targetSquare.appendChild(activePiece);
      }
    }

    // 2. Clear highlights AFTER checking the drop
    clearHighlights();
  }

  activePiece = null;
  isDragging = false;
});

function movePieceToCursor(e) {
  const halfWidth = activePiece.offsetWidth / 2;
  const halfHeight = activePiece.offsetHeight / 2;
  activePiece.style.left = `${e.clientX - halfWidth}px`;
  activePiece.style.top = `${e.clientY - halfHeight}px`;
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

function handlePieceClick(piece) {
  clearHighlights();

  const currentSquare = piece.parentElement;
  const row = Number(currentSquare.dataset.row);
  const col = Number(currentSquare.dataset.col);
  const type = piece.dataset.type;
  const color = piece.dataset.color;

  // White moves UP (-1), Black moves DOWN (+1)
  const direction = color === 'white' ? 1 : -1;

  // 1. PAWN: 1 square forward (and 2 squares if on starting row)
  if (type === 'pawn') {
    const oneStep = getSquare(row + direction, col);
    if (oneStep) oneStep.classList.add('highlight');
    

    // Fixed starting rows: White starts at row 6, Black at row 1
    const isStartingRow = (color === 'white' && row === 1) || (color === 'black' && row === 6);
    if (isStartingRow) {
      const twoSteps = getSquare(row + direction * 2, col);
      if (twoSteps) twoSteps.classList.add('highlight');
    }
  }

  const diagonalDirections = [
      [-1, -1],
      [-1,  1],
      [ 1, -1],
      [ 1,  1]
    ];

  // 2. BISHOP: slide along all 4 diagonal directions
  if (type === 'bishop') {
    diagonalDirections.forEach(([dRow, dCol]) => {
      let r = row + dRow;
      let c = col + dCol;

      while (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
        const target = getSquare(r, c);
        if (target) target.classList.add('highlight');
        r += dRow;
        c += dCol;
      }
    });
  }

  if (type === 'queen') {
      diagonalDirections.forEach(([dRow, dCol]) => {
      let r = row + dRow;
      let c = col + dCol;

      while (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
        const target = getSquare(r, c);
        if (target) target.classList.add('highlight');
        r += dRow;
        c += dCol;
        
      }});
      
      for(let i=0;i<8;i++){
        getSquare(i,col).classList.add('highlight');

      }

      for(let i=0;i<8;i++){
        getSquare(row,i).classList.add('highlight');
        
      }
      piece.parentElement.classList.remove('highlight');}
    


    if (type === 'rook'){
      for(let i=0;i<8;i++){
        getSquare(i,col).classList.add('highlight');

      }

      for(let i=0;i<8;i++){
        getSquare(row,i).classList.add('highlight');
        
      }
      piece.parentElement.classList.remove('highlight');
    }
  
    if (type === 'knigth'){
      let c=col
      let r=row

      r+=2
      night1(r,c);
      r-=4
      night1(r,c)
      r=row
      c+=2
      night2(r,c)
      c-=4
      night2(r,c)
      
      

    }

    if(type === 'king'){
      const king=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]
      king.forEach(([dRow, dCol]) => {
        let r=row+dRow
        let c=col+dCol
      let target=getSquare(r,c);
      if(target){
        target.classList.add('highlight')
      }
      })
}}

function night1(re,ce){
  let target=getSquare(re,ce+1)
  if(target){
    target.classList.add('highlight');
  }
  target=getSquare(re,ce-1)
  if(target){
    target.classList.add('highlight');
  }
}
function night2(re,ce){
  let target = getSquare(re + 1, ce);
  if (target) 
    target.classList.add('highlight');

  target = getSquare(re - 1, ce);
  if (target) 
    target.classList.add('highlight');
}

let player = null;
let board = document.getElementById("board")
const b=document.querySelector(".btnb")
const w=document.querySelector(".btnw")
const sidew=document.querySelector(".sidew")
const sideb=document.querySelector(".sideb")

b.addEventListener('click', (z)=> {
  player="black"
  board.style.display="grid"
  b.parentElement.style.display="none"
  sidew.parentElement.style.display="flex"
})
w.addEventListener('click', ()=> {
  player="white"
  board.style.display="grid"
  w.parentElement.style.display="none"
  sideb.parentElement.style.display="flex"
})


