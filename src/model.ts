import { showSnakePart, removeSnakePart, showTreasure, showScore, gameOver } from "./view";
import { stopTheSnake, updateSpeed } from "./controller";

const snake: ([number, number][]) = [];
const treasures: [number, number, string][] = [];
let score = 0;
let speed = 500;
const minSpeed = 100; // ms between moves at the highest speed
let isGameOver = false;

const noRows = 12; const noCols = 12;
let snakeDir = ""; let prevSnakeDir = "";
const opposite: { [dir: string]: string } = { NORTH: "SOUTH", SOUTH: "NORTH", EAST: "WEST", WEST: "EAST" };

// Create and shows the snakehead
const headPos = createSnakeHead(noRows, noCols);
const headRow = headPos[0]; const headCol = headPos[1];
snake.push([headRow, headCol]);
showSnakePart(headRow, headCol, "O");


// Create and show the treasures
for(let i=0; i < 2; i++) {
    createAndShowTreasure("red");
    createAndShowTreasure("blue");
    createAndShowTreasure("green");
}

// MODEL functions
function createSnakeHead(noRows:number, noCols:number) : [number, number] {
    let row = Math.floor(Math.random() * noRows);
    let col = Math.floor(Math.random() * noCols);
    return [row, col];
}

// Returns a random direction that does not take the head straight out of the board
export function getStartDirection() {
    const [row, col] = snake[0];
    const directions = ["NORTH", "SOUTH", "WEST", "EAST"].filter(dir =>
        (dir === "NORTH" && row > 0) || (dir === "SOUTH" && row < noRows - 1) ||
        (dir === "WEST" && col > 0) || (dir === "EAST" && col < noCols - 1));
    return directions[Math.floor(Math.random() * directions.length)];
}

// Places a treasure on a random cell that is not covered by the snake or another treasure
function createAndShowTreasure(color:string) {
    const isTaken = (row:number, col:number) =>
        snake.some(part => part[0] === row && part[1] === col) ||
        treasures.some(treasure => treasure[0] === row && treasure[1] === col);

    const freeCells: [number, number][] = [];
    for(let row=0; row < noRows; row++) {
        for(let col=0; col < noCols; col++) {
            if(!isTaken(row, col)) freeCells.push([row, col]);
        }
    }
    if(freeCells.length === 0) return;

    const [row, col] = freeCells[Math.floor(Math.random() * freeCells.length)];
    treasures.push([row, col, color]);
    showTreasure(row, col, color);
}

export function moveSnake(dir:string) {
    let length = snake.length;
    let head = snake[0]; let back = snake[length-1]

    let headRow = head[0]; let headCol = head[1];
    let backRow = back[0]; let backCol = back[1];

    // A 180 degree turn is ignored: the snake keeps its previous direction
    if(dir === opposite[prevSnakeDir]) dir = prevSnakeDir;
    snakeDir = dir;

    if(dir === "NORTH") headRow--;
    else if(dir === "SOUTH") headRow++;
    else if(dir === "EAST") headCol++;
    else if(dir === "WEST") headCol--;

    // Update the snake's back position, deletes it and moves it in front
    back[0] = headRow; back[1] = headCol;
    let bakreDel = snake.pop(); snake.unshift(bakreDel!);

    if(back[0] === noRows || back[1] === noCols || back[0] === -1 || back[1] === -1) {
        stopTheSnake(); gameOver(); isGameOver = true; return;
    }

    removeSnakePart(backRow, backCol);
    showSnakePart(back[0], back[1], "O");
    
    // Important that the former front part is drawn as X instead of O
    if(snake.length > 1) showSnakePart(snake[1][0], snake[1][1], "");
   
    if(headCrashControl()) return;
    treasureControl(headRow, headCol, backRow, backCol);
    prevSnakeDir = snakeDir;
}


// Returns true (and ends the game) if the head has hit the snake's own body
function headCrashControl() {
    const [headRow, headCol] = snake[0];
    const crashed = snake.slice(1).some(part => part[0] === headRow && part[1] === headCol);
    if(crashed) {
        stopTheSnake(); gameOver(); isGameOver = true;
    }
    return crashed;
}


function treasureControl(headRow:number, headCol:number, 
                         backRow:number, backCol:number) {
    const index = treasures.findIndex(treasure => treasure[0] === headRow && treasure[1] === headCol);
    if(index === -1) return;

    // The eaten treasure is removed so the same cell cannot be eaten again
    const [eaten] = treasures.splice(index, 1);
    snake.push([backRow, backCol]);
    showSnakePart(backRow, backCol, "");
    createAndShowTreasure(eaten[2]);
    speed = Math.max(speed - 20, minSpeed);
    updateScore();
    updateSpeed();
}

export function updateScore() {
    showScore(++score);
}

export function getSpeed() {
    return speed;
}

export function statusGameOver() {
    return isGameOver;
}