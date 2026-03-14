// Definição de uma linha (parede ou partição)
export class Line {
    constructor(x1, y1, x2, y2, color="white", texIndex=0, sector=null, portal=false, neighbor=null){
        this.x1 = x1;
        this.y1 = y1;
        this.x2 = x2;
        this.y2 = y2;

        this.color = color;
        this.texIndex = texIndex;
        this.sector = sector;

        this.portal = portal;
        this.neighbor = neighbor; // ← ESSENCIAL
    }
    /*
    constructor(x1, y1, x2, y2, color = "white", texIndex = 0, sector = { floor: 0, ceil: 64 }) {
        this.x1 = x1; 
        this.y1 = y1;
        this.x2 = x2; 
        this.y2 = y2;
        this.color = color;
        this.texIndex = texIndex;
        this.sector = sector;
    }
    */
}