import { NPC } from "./NPC.js";
import { Player } from "../Player.js";
export class Civilian extends NPC {
    static count = 0;
    constructor(canvas, x, y) {
        super(canvas, x, y);
        this.typeNPC = NPC.npcTypes.civilian;
        Civilian.count++;
    }
    draw() {
        super.draw();
    }
    update() {
        super.update();
    }
}