//Problem-01: New Price for Eid Sale

function newPrice(currentPrice, discount){

if(typeof currentPrice !== "number" || typeof discount !== "number") {

return "Invalid";

}

if (discount < 0 || discount > 100){

return "Invalid";

}

let eidDiscount = (currentPrice * discount)/100;

let lastPrice = currentPrice - eidDiscount;

return lastPrice.toFixed(3);

}

//Problem-02: OTP Validation for Zapshift

function validOtp(otp){

if (typeof otp !== "string"){

return "Invalid";

}

if (otp.length !== 8){

return false;

}

if (!otp.startsWith("ph-")){

return false;

}

return true;

}

//Problem-03: BCS Final Score Calculator

function finalScore(omr) {

if(typeof omr!=="object" || omr===null || Array.isArray(omr)){

return "Invalid";

}

if(typeof omr.right!=="number" || typeof omr.wrong!=="number" || typeof omr.skip!=="number"){

return "Invalid";

}

if(omr.right+omr.wrong+omr.skip!==100){

return "Invalid";

}

let mark=(omr.right*1)+(omr.wrong*-0.5)+(omr.skip*0);

return Math.round(mark);

}

//Problem-04: Upcoming Gono Vote

function gonoVote(array){

if(!Array.isArray(array)){

return "Invalid";

}

let ha=0;

let na=0;

for(let i=0;i<array.length;i++){

if(array[i]==="ha"){

ha++;

} else if(array[i]==="na"){

na++;

}

}

if(ha>na){

return true;

} else if(ha===na){

return "equal";

} else{

return false;

}

}

//Problem-05: Text Analyzer for an AI Company

function analyzeText(str){

if (typeof str !== "string"){

return "Invalid";

}

if (str.trim() === ""){

return "Invalid";

}

let stringWords = str.split(" ");

let longwords="";

let longLength=0;

for (let i=0;i<stringWords.length;i++){

let w=stringWords[i];

if (w.length>longLength){

longLength=w.length;

longwords=w;

}

}

let lastString=stringWords.join("");

let token=lastString.length;

return { longwords: longwords, token: token };

}