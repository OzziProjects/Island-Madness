// Handles all of the NPCs in the game
// Will pass in NPC instances to the Game class
import { NPC } from "./NPC.js";
import { Civilian } from "./Civilian.js";
import { StreetCriminal } from "./StreetCriminal.js";
import { Police } from "./Police.js";

export class NPCManager {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.npcs = {
            "civilian": [
                new Civilian(canvas, 0, 0),
                new Civilian(canvas, 100, 100),
                // new Civilian(canvas, 200, 200)
            ],
            "streetCriminal": [
                new StreetCriminal(canvas, 50, 50),
                new StreetCriminal(canvas, 150, 150) 
            ],
            "police": [
                new Police(canvas, 75, 75),
                new Police(canvas, 175, 175)
            ]
        };
    }
}