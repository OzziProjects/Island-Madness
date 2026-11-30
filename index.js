'use strict';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const freeCameraStatus = document.getElementById('freeCameraStatus');
const playerDirectionStatus = document.getElementById('playerDirectionStatus');
const playerPositionStatus = document.getElementById('playerPositionStatus');
const playerInteractionBox = document.getElementById('playerInteractionBox');

import { Game } from './Classes/Game.js';

let domHasLoaded = false;

// What size are your grid boxes?
export const gridBoxAspectRatio = {'width': 16, 'height': 16};
const aspectRatio = {'width': 16, 'height': 9};
const sizeMultiplier = 20;

canvas.width = aspectRatio.width * sizeMultiplier;
canvas.height = aspectRatio.height * sizeMultiplier;
freeCameraStatus.style.width = '100px';
freeCameraStatus.style.height = '20px';
playerDirectionStatus.style.width = '100px';
playerDirectionStatus.style.height = '20px';
playerPositionStatus.style.width = '100px';
playerPositionStatus.style.height = '20px';
playerInteractionBox.style.width = '200px';
playerInteractionBox.style.height = '50px';

function scaleCanvas(scaleMultiplier) {
  // Assigning 'top left' to the canvas transform origin allows it to stay in place
  canvas.style.transformOrigin = 'top left';
  canvas.style.left = '50%';
  canvas.style.top = '50%';
  canvas.style.transform = `scale(${ scaleMultiplier }) translateX(-50%) translateY(-50%)`;
  console.log(canvas.getBoundingClientRect().left, canvas.getBoundingClientRect().top);

  freeCameraStatus.style.transformOrigin = 'top left';
  freeCameraStatus.style.left =  `${canvas.getBoundingClientRect().left}px`;
  freeCameraStatus.style.top = `${canvas.getBoundingClientRect().top}px`;
  freeCameraStatus.style.transform = `scale(${ scaleMultiplier })`;
  console.log(freeCameraStatus.getBoundingClientRect().left, freeCameraStatus.getBoundingClientRect().top);
  
  playerDirectionStatus.style.transformOrigin = 'top right';
  playerDirectionStatus.style.right =  `${canvas.getBoundingClientRect().left}px`;
  playerDirectionStatus.style.top = `${canvas.getBoundingClientRect().top}px`;
  playerDirectionStatus.style.transform = `scale(${ scaleMultiplier })`;
  console.log(playerDirectionStatus.getBoundingClientRect().left, playerDirectionStatus.getBoundingClientRect().top);

  playerPositionStatus.style.transformOrigin = 'bottom right';
  playerPositionStatus.style.right =  `${canvas.getBoundingClientRect().left}px`;
  playerPositionStatus.style.bottom = `${canvas.getBoundingClientRect().top}px`;
  playerPositionStatus.style.transform = `scale(${ scaleMultiplier })`;
  playerPositionStatus.style.fontSize = `${12}px`;
  console.log(playerPositionStatus.getBoundingClientRect().left, playerPositionStatus.getBoundingClientRect().top);

  playerInteractionBox.style.transformOrigin = 'bottom left';
  playerInteractionBox.style.left =  `50%`;
  playerInteractionBox.style.bottom = `${canvas.getBoundingClientRect().top}px`;
  playerInteractionBox.style.fontSize = `${12}px`;
  playerInteractionBox.style.transform = `scale(${ scaleMultiplier }) translateX(-50%)`;
}
scaleCanvas(3);

// Initialize the game instance and set up key tracking
export const game = new Game();
game.keyTrackerUpdate();

function resetCanvas() {
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function animate(timestamp) {
    // Skip animation until the DOM has fully loaded
  if (!domHasLoaded) { requestAnimationFrame(animate); return; }

  // Do stuff inside of a fps function
  // Example => fpsFunction(timestamp);
  // For now, put reset function below

  resetCanvas();
  Game.freeCameraPressed();
  game.updateEntities();
  requestAnimationFrame(animate);
}

// Method to check if the DOM has fully loaded
function loadedDOMCheck() {
  window.addEventListener('DOMContentLoaded', () => {
    domHasLoaded = true;
  });
}

loadedDOMCheck();

animate();