import { moveSnake, getSpeed, statusGameOver, getStartDirection } from "./model";

const btn_up = document.querySelector(".btn-up");
const btn_left = document.querySelector(".btn-left");
const btn_right = document.querySelector(".btn-right");
const btn_down = document.querySelector(".btn-down");
let interval:NodeJS.Timer;
// The direction used at the next move. The start direction is chosen at the first move,
// when the model has placed the snake's head
let direction = "";

startGame();

function startGame() {
    interval = setInterval(step, 500);
}

function step() {
    if(direction === "") direction = getStartDirection();
    moveSnake(direction);
}

// Only stores the direction, so key presses do not restart (and delay) the interval
export function changeDir(newDirection:string) {
    direction = newDirection;
}

// Restarts the interval with the current speed
export function updateSpeed() {
    if(!statusGameOver()) {
        clearInterval(interval);
        interval = setInterval(step, getSpeed());
    }
}

export function stopTheSnake() {
    clearInterval(interval);
}


// Adding event listeners
btn_left!.addEventListener("click", () => changeDir("WEST"));
btn_up!.addEventListener("click", () => changeDir("NORTH"));
btn_right!.addEventListener("click", () => changeDir("EAST"));
btn_down!.addEventListener("click", () => changeDir("SOUTH"));

document.addEventListener("keydown", evt => {
    if(evt.code === "ArrowUp") changeDir("NORTH");
    else if(evt.code === "ArrowDown") changeDir("SOUTH")
    else if(evt.code === "ArrowLeft") changeDir("WEST")
    else if(evt.code === "ArrowRight") changeDir("EAST")
})
