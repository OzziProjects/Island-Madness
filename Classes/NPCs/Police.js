import { NPC } from "./NPC.js";
import { Player } from "../Player.js";

export class Police extends NPC {
    static count = 0;
    constructor(canvas, x, y) {
        super(canvas, x, y);
        this.typeNPC = NPC.npcTypes.police;
        Police.count++;
    }
    draw() {
        super.draw();
        // Draw a blue rectangle representing the police's presence
        this.ctx.fillStyle = "darkblue";
        if (!Player.freeCamera) {
            this.ctx.fillRect(this.currentPos.x - Player.cameraPosition.x, this.currentPos.y - Player.cameraPosition.y, this.width, 15);
        }
        else {
            this.ctx.fillRect(this.currentPos.x  - Player.freeCameraPosition.x, this.currentPos.y - Player.freeCameraPosition.y, this.width, 15);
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