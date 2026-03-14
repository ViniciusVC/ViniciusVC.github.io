import { stnUrlImgWolf } from "./imglist_wolf.js";
import { stnUrlImgPlayTime } from "./imglist_playtime.js";

function funImgList(nuverso) {
	if(nuverso=="Wolf"){
		return stnUrlImgWolf;
	}else if(nuverso=="PlayTime"){
		return stnUrlImgPlayTime;
	}else{
		return stnUrlImgWolf;
	}
}

export {funImgList};