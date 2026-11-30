import { Game } from "./Game.js";
import { game } from "../index.js";
import { NPC } from "./NPCs/NPC.js";

export class Player {
    // A camera position is necessary to adjust the view based on the player's movement
    // If freeCamera is enabled, the camera will not follow the player, but can be controlled independently
    static cameraPosition = {x: 0, y: 0};
    // When freeCamera is enabled, the freeCameraPosition will start off at {x: 0, y: 0}
    // If freeCamera becomes disabled, the camera will go back to following the player
    static freeCamera = false;
    static freeCameraPosition = {x: 0, y: 0};
    static freeCameraPress = false;
    static cameraDirection = "none";
    static cameraSpeed = 2;

    static speed = 1;
    static direction = "none";
    static collisionDetected = false;
    static collisionDetectedDirection = "none";
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.playerDirectionStatus = document.getElementById("playerDirectionStatus-Text");
        this.playerPositionStatus = document.getElementById("playerPositionStatus-Text");
        this.width = 32;
        this.height = 32;
        this.iniPos = {x: 64, y: 128};
        this.currentPos = {x: this.iniPos.x, y: this.iniPos.y};
        this.color = "blue";
        this.facingDirection = "down";
        this.initializePlayerPositionStatus = false;
        this.interacting = false;
    }
    draw() {
        this.ctx.fillStyle = this.color;
        if (!Player.freeCamera) {
            this.ctx.fillRect(this.currentPos.x - Player.cameraPosition.x, this.currentPos.y - Player.cameraPosition.y, this.width, this.height);
        }
        else {
            this.ctx.fillRect(this.currentPos.x - Player.freeCameraPosition.x , this.currentPos.y - Player.freeCameraPosition.y, this.width, this.height);
        }
    }
    update() {
        if (!this.initializePlayerPositionStatus) {
            this.playerPositionStatus.textContent = `Position: (${this.currentPos.x}, ${this.currentPos.y})`;
            this.initializePlayerPositionStatus = true;
        }
        this.draw();

        // console.log(Game.keyTracker["i"]);

        if (Game.movementKeyPressed().pressed) {
            this.move(Game.movementKeyPressed().direction);
        }
        else {
            Player.direction = "none";
        }

        if (Player.freeCamera) {
            if (Game.cameraMovementKeyPressed().pressed) {
                Player.moveCamera(Game.cameraMovementKeyPressed().direction);
            }
            else {
                Player.cameraDirection = "none";
            }
        }

        this.cameraFollow();
    }
    updateFacingDirection(direction) {
        if (this.facingDirection !== direction) {
            this.facingDirection = direction;
            this.playerDirectionStatus.textContent = direction.charAt(0).toUpperCase() + direction.slice(1);
        }
    }
    updatePlayerPosition(direction) {
        if (Player.collisionDetectedDirection === direction) {
                return;
        }
        switch(direction) {
            case "up":
                this.updateFacingDirection("up");
                this.currentPos.y -= Player.speed;
                break;
            case "down":
                this.updateFacingDirection("down");
                this.currentPos.y += Player.speed;
                break;
            case "left":
                this.updateFacingDirection("left");
                this.currentPos.x -= Player.speed;
                break;
            case "right":
                this.updateFacingDirection("right");
                this.currentPos.x += Player.speed;
                break;
        }
        this.playerPositionStatus.textContent = `Position: (${this.currentPos.x}, ${this.currentPos.y})`;
    }
    move(direction) {
        Player.direction = direction;
        this.updatePlayerPosition(direction);
    }
    static moveCamera(direction) {
        Player.cameraDirection = direction;
        switch(direction) {
            case "cameraUp":
                Player.freeCameraPosition.y -= Player.cameraSpeed;
                break;
            case "cameraDown":
                Player.freeCameraPosition.y += Player.cameraSpeed;
                break;
            case "cameraLeft":
                Player.freeCameraPosition.x -= Player.cameraSpeed;
                break;
            case "cameraRight":
                Player.freeCameraPosition.x += Player.cameraSpeed;
                break;
        }
    }
    static resetCameraBackToPlayer() {
        const playerInstance = game.player;
        const canvasInstance = game.canvas;
        if (Player.freeCamera) {
            Player.cameraPosition.x = playerInstance.currentPos.x - (canvasInstance.width / 2) + (playerInstance.width / 2);
            Player.cameraPosition.y = playerInstance.currentPos.y - (canvasInstance.height / 2) + (playerInstance.height / 2);
            Player.freeCameraPosition.x = Player.cameraPosition.x;
            Player.freeCameraPosition.y = Player.cameraPosition.y;
        }
    }
    cameraFollow() {
        if (!Player.freeCamera) {
            // console.log("Cam", Player.cameraPosition.x, Player.cameraPosition.y, ":", "FreeCam", Player.freeCameraPosition.x, Player.freeCameraPosition.y, ":", "Pl", this.currentPos.x, this.currentPos.y);
            Player.cameraPosition.x = this.currentPos.x - (this.canvas.width / 2) + (this.width / 2);
            Player.cameraPosition.y = this.currentPos.y - (this.canvas.height / 2) + (this.height / 2);
        }
        else {
            // console.log("Cam", Player.cameraPosition.x, Player.cameraPosition.y, ":", "FreeCam", Player.freeCameraPosition.x, Player.freeCameraPosition.y, ":", "Pl", this.currentPos.x, this.currentPos.y);
        }
    }
    static setFreeCamera(state) {
        Player.resetCameraBackToPlayer();
        console.log("Free Camera State:", state);
        if (state === true) {
            Player.freeCameraPosition.x = Player.cameraPosition.x;
            Player.freeCameraPosition.y = Player.cameraPosition.y;
        }
        Player.freeCamera = state;
    }
    static getPlayerDirection() {
        return Player.direction;
    }
    static getCameraDirection() {
        return Player.cameraDirection;
    }
}