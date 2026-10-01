//generate a random color
const randomcolor=function(){
    const hex="0123456789ABCDEF";
    let color="#";
    for(let i=0;i<6;i++){
      color+=hex[Math.floor(Math.random()*16)];
    }
    return color;
};
console.log(randomcolor());

let intervalID;//scope ke liye ise yaha declare karenge kyunki 
// agar ise startchangingcolor ke ander declare karenge to stopchangingcolor me access ni kr payenge

//startchanigcolor function
const startChangingColor=function(){
   if(!intervalID){//corner cases=intervelid already set hai to dobara set ni krna chahiye
       intervalID=setInterval(changeBackgroundColor,1000);
   }
   function changeBackgroundColor(){//isko continous change karwane ke liye setInterval me function call krna hoga
      document.body.style.backgroundColor=randomcolor();
   }
}
//stopchangingcolor function
const stopChangingColor=function(){
   clearInterval(intervalID);
   intervalID=null;//corner case=dobara start krne ke liye intervalid ko null krna hoga
}
document.querySelector("#start").addEventListener("click",startChangingColor);
document.querySelector("#stop").addEventListener("click",stopChangingColor);
