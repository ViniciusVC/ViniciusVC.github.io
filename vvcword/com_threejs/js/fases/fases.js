import {fase_modelo1} from "./fase1.js";
import {fase_modelo2} from "./fase2.js";
import {fase_modelo3} from "./fase3.js";
import {fase_modelo4} from "./fase4.js";

function fase(numFase){ 
  console.log("Carregar fase"+numFase+".js");
  if(numFase==2){
    return fase_modelo2();
  }else if(numFase==3){
    return fase_modelo3();
  }else if(numFase==4){
    return fase_modelo4();
  }else{
    return fase_modelo1();
  }
}

export {fase};  
//export default fase; 