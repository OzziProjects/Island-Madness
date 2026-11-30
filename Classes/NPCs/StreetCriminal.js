import { NPC } from "./NPC.js";
import { Player } from "../Player.js";
export class StreetCriminal extends NPC {
    static count = 0;
    constructor(canvas, x, y) {
        super(canvas, x, y);
        this.typeNPC = NPC.npcTypes.streetCriminal;
        StreetCriminal.count++;
    }
    draw() {
        super.draw();
        // Draw a black rectangle representing the street criminal's presence
        this.ctx.fillStyle = "black";
        if (!Player.freeCamera) {
            this.ctx.fillRect(this.currentPos.x - Player.cameraPosition.x, this.currentPos.y - Player.cameraPosition.y, this.width, 20);
        }
        else {
            this.ctx.fillRect(this.currentPos.x  - Player.freeCameraPosition.x, this.currentPos.y - Player.freeCameraPosition.y, this.width, 20);
        }
    }
    update() {
        super.update();
        if (!Player.freeCamera) {
        }
        else {

        }
    }
}