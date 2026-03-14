//usando apenas a camadas 2.
function fase_modelo1(Line, BSPNode){
const partition=[];
let geometrias = [];
let totalgeometrias = 0;

totalgeometrias++;
geometrias[totalgeometrias] = [];
geometrias[totalgeometrias][0] = new Line(10,10,20,10,"red",503); geometrias[totalgeometrias][1] = new Line(20,10,20,20,"red",503);
geometrias[totalgeometrias][2] = new Line(20,20,10,20,"red",503); geometrias[totalgeometrias][3] = new Line(10,20,10,10,"red",503);

totalgeometrias++;
geometrias[totalgeometrias] = [];
geometrias[totalgeometrias][0] = new Line(10,40,20,40,"red",503); geometrias[totalgeometrias][1] = new Line(20,40,20,50,"red",503);
geometrias[totalgeometrias][2] = new Line(20,50,10,50,"red",503); geometrias[totalgeometrias][3] = new Line(10,50,10,40,"red",503);

totalgeometrias++;
geometrias[totalgeometrias] = [];
geometrias[totalgeometrias][0] = new Line(20,20,30,20,"red",503); geometrias[totalgeometrias][1] = new Line(30,20,30,30,"red",503);
geometrias[totalgeometrias][2] = new Line(30,30,20,30,"red",503); geometrias[totalgeometrias][3] = new Line(20,30,20,20,"red",503);
// Linha para dividir um grupo de bloco de outro grupo.
partition[0] = new Line(30, 0, 30, 70);
const node0 = new BSPNode(partition[0]);
nodeFront.front = { walls: [geometrias[totalgeometrias-1][0], geometrias[totalgeometrias-1][1],geometrias[totalgeometrias-1][2],geometrias[totalgeometrias-1][3]] };
nodeFront.back = { walls: [geometrias[totalgeometrias][0], geometrias[totalgeometrias][1], geometrias[totalgeometrias][2], geometrias[totalgeometrias][3]]};

totalgeometrias++;
geometrias[totalgeometrias] = [];
geometrias[totalgeometrias][0] = new Line(30,30,40,30,"red",503); geometrias[totalgeometrias][1] = new Line(40,30,40,40,"red",503);
geometrias[totalgeometrias][2] = new Line(40,40,30,40,"red",503); geometrias[totalgeometrias][3] = new Line(30,40,30,30,"red",503);
// Linha para dividir um grupo de bloco de outro grupo.
partition[1] = new Line(40, 0, 40, 70);
const node1 = new BSPNode(partition[1]);
nodeFront.front = { walls: [geometrias[totalgeometrias-1][0], geometrias[totalgeometrias-1][1],geometrias[totalgeometrias-1][2],geometrias[totalgeometrias-1][3]] };
nodeFront.back = { walls: [geometrias[totalgeometrias][0], geometrias[totalgeometrias][1], geometrias[totalgeometrias][2], geometrias[totalgeometrias][3]]};

totalgeometrias++;
geometrias[totalgeometrias] = [];
geometrias[totalgeometrias][0] = new Line(40,10,50,10,"red",503); geometrias[totalgeometrias][1] = new Line(50,10,50,20,"red",503);
geometrias[totalgeometrias][2] = new Line(50,20,40,20,"red",503); geometrias[totalgeometrias][3] = new Line(40,20,40,10,"red",503);

totalgeometrias++;
geometrias[totalgeometrias] = [];
geometrias[totalgeometrias][0] = new Line(40,40,50,40,"red",503); geometrias[totalgeometrias][1] = new Line(50,40,50,50,"red",503);
geometrias[totalgeometrias][2] = new Line(50,50,40,50,"red",503); geometrias[totalgeometrias][3] = new Line(40,50,40,40,"red",503);
// Linha para dividir um grupo de bloco de outro grupo.
partition[2] = new Line(50, 0, 50, 70);
const node2 = new BSPNode(partition[2]);
nodeFront.front = { walls: [geometrias[totalgeometrias-1][0], geometrias[totalgeometrias-1][1],geometrias[totalgeometrias-1][2],geometrias[totalgeometrias-1][3]] };
nodeFront.back = { walls: [geometrias[totalgeometrias][0], geometrias[totalgeometrias][1], geometrias[totalgeometrias][2], geometrias[totalgeometrias][3]]};

return tempRoot;
}
export { fase_modelo1 };