import { Player } from "../Player.js";
import { game } from "../../index.js";
import { Game } from "../../Classes/Game.js";

const playerInteractionBox = document.getElementById('playerInteractionBox');
const playerInteractionBoxText = document.getElementById('playerInteractionBox-Text');

export class NPC {
    static count = 0;
    // Define the different types of NPCs
    static npcTypes = {
        "civilian": 0,
        "streetCriminal": 1,
        "police": 2
    };
    // This flag ensures that only one NPC can interact with the player at a time
    static playerInteractionExists = false; // If true, rest of the NPCs will not initiate interaction with the player

    constructor(canvas, x, y) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.width = 32;
        this.height = 32;
        this.iniPos = {x: x, y: y};
        this.currentPos = {x: this.iniPos.x, y: this.iniPos.y};
        this.color = "brown";
        this.type = "npc";
        this.interactingWithPlayer = false;
        this.index = NPC.count;
        NPC.count++;
    }
    draw() {
        this.ctx.fillStyle = this.color;
        if (!Player.freeCamera) {
            this.ctx.fillRect(this.currentPos.x - Player.cameraPosition.x, this.currentPos.y - Player.cameraPosition.y, this.width, this.height);
        }
        else {
            this.ctx.fillRect(this.currentPos.x - Player.freeCameraPosition.x, this.currentPos.y - Player.freeCameraPosition.y, this.width, this.height);
        }
    }
    update() {
        this.draw();
        this.checkForPlayerCollision();
        this.checkForPlayerInteraction();
    }
    checkForPlayerCollision() {
        const playerPos = game.player.currentPos;
        const playerSize = {width: game.player.width, height: game.player.height};
        const playerDirection = Player.direction;

        let collisionDetected = false;
        let collisionDirection = "none";
        
        // Check for collision between the player and this NPC
        // Player Top Collision (Head)
        if (playerPos.y <= this.currentPos.y + this.height &&
            playerPos.y + playerSize.height >= this.currentPos.y + this.height &&
            playerPos.x + playerSize.width > this.currentPos.x &&
            playerPos.x < this.currentPos.x + this.width) {
            if (playerDirection === "up") {
                playerPos.y = this.currentPos.y + playerSize.height;
                collisionDetected = true;
                collisionDirection = "up";
            }
        }
        // Player Bottom Collision (Feet)
        if (playerPos.y <= this.currentPos.y &&
                 playerPos.y + playerSize.height >= this.currentPos.y &&
                 playerPos.x + playerSize.width > this.currentPos.x &&
                 playerPos.x < this.currentPos.x + this.width) {
            if (playerDirection === "down") {
                playerPos.y = this.currentPos.y - playerSize.height;
                collisionDetected = true;
                collisionDirection = "down";
            }
        }
        
        // Player Left Collision (Side)
        if (playerPos.y + playerSize.height > this.currentPos.y &&
                 playerPos.y < this.currentPos.y + this.height &&
                 playerPos.x <= this.currentPos.x + this.width &&
                 playerPos.x + playerSize.width >= this.currentPos.x + this.width) {
            if (playerDirection === "left") {
                playerPos.x = this.currentPos.x + this.width;
                collisionDetected = true;
                collisionDirection = "left";
            }
        }
        // Player Right Collision (Side)
        if (playerPos.y + playerSize.height > this.currentPos.y &&
                 playerPos.y < this.currentPos.y + this.height &&
                 playerPos.x + playerSize.width >= this.currentPos.x &&
                 playerPos.x <= this.currentPos.x) {
            if (playerDirection === "right") {
                playerPos.x = this.currentPos.x - playerSize.width;
                collisionDetected = true;
                collisionDirection = "right";
            }
        }

        Player.collisionDetected = collisionDetected;
        Player.collisionDetectedDirection = collisionDirection;
    }
    checkIfPlayerIsNear() {
        const playerPos = game.player.currentPos;
        const playerSize = {width: game.player.width, height: game.player.height};

        const npcCenter = {x: this.currentPos.x + this.width / 2, y: this.currentPos.y + this.height / 2};
        const playerCenter = {x: playerPos.x + playerSize.width / 2, y: playerPos.y + playerSize.height / 2};

        const distance = Math.sqrt(Math.pow(npcCenter.x - playerCenter.x, 2) + Math.pow(npcCenter.y - playerCenter.y, 2));
        return distance < 50; // Example proximity threshold
    }
    checkIfPlayerIsLookingAt() {
        // Determine if the player is looking at the NPC based on the player's direction
        const playerDirection = game.player.facingDirection;
        const playerPos = game.player.currentPos;
        const playerSize = {width: game.player.width, height: game.player.height};

        switch (playerDirection) {
            case "up":
                return playerPos.y > this.currentPos.y + this.height;
            case "down":
                return playerPos.y + playerSize.height < this.currentPos.y;
            case "left":
                return playerPos.x > this.currentPos.x + this.width;
            case "right":
                return playerPos.x + playerSize.width < this.currentPos.x;
            default:
                return false;
        }
    }
    checkForPlayerInteraction() {
        // If another NPC is already interacting with the player, don't check for interaction
        if (NPC.playerInteractionExists && !this.interactingWithPlayer) {
            // console.log(this.index);
            return;
        }

        // If no interaction is occurring with the player, start looking for potential interaction
        if (!NPC.playerInteractionExists && !this.interactingWithPlayer) {
            // Check if the player is near and interacting
            if (this.checkIfPlayerIsNear() && Game.keyTracker["i"]) {
                // Check if player is looking at the NPC (facing direction)
                if (this.checkIfPlayerIsLookingAt()) {
                    Game.keyTracker["i"] = false; // Consume the key only when actually using it
                    this.talkToPlayer();
                }
            }
        }
        else if (NPC.playerInteractionExists && this.interactingWithPlayer) {
            if (this.checkIfPlayerIsNear() && Game.keyTracker["i"]) {
                // Check if player is looking at the NPC (facing direction)
                if (this.checkIfPlayerIsLookingAt()) {
                    Game.keyTracker["i"] = false; // Consume the key only when actually using it
                    this.talkToPlayer();
                }
            }
            else if (!this.checkIfPlayerIsNear()) {
                this.interactingWithPlayer = false;
                NPC.playerInteractionExists = false;
                game.player.interacting = false;
                playerInteractionBox.style.display = 'none';
                playerInteractionBoxText.textContent = "";
            }
        }
    }
    talkToPlayer() {
        if (!game.player.interacting) {
            game.player.interacting = true;
            this.interactingWithPlayer = true;
            NPC.playerInteractionExists = true; // Set the flag to indicate an interaction is happening
            playerInteractionBox.style.display = 'flex';
            playerInteractionBoxText.textContent = "Hello! How's it going?";
            console.log("Talking to player");
            Game.keyTracker["i"] = false;
        }
        else if (game.player.interacting) {
            game.player.interacting = false;
            this.interactingWithPlayer = false;
            NPC.playerInteractionExists = false; // Reset the flag as interaction ended
            playerInteractionBox.style.display = 'none';
            playerInteractionBoxText.textContent = "";
            Game.keyTracker["i"] = false;
        }
    }
}

