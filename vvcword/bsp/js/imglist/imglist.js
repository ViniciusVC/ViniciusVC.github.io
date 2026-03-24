import { stnUrlImgWolf } from "./imglist_wolf.js";
import { stnUrlImgPlayTime } from "./imglist_playtime.js";
import { stnUrlImgVVC } from "./imglist_vvc.js";

function funImgList(nuverso) {
	if(nuverso=="Wolf"){
		return stnUrlImgWolf;
	}else if(nuverso=="PlayTime"){
		return stnUrlImgPlayTime;
	}else if(nuverso=="VVC"){
		return stnUrlImgVVC;
	}else{
		return stnUrlImgVVC;
	}
}

export {funImgList};