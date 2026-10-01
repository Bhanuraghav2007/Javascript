// function multiplyby5(num){//function also refer as object
//     return num * 5;
// }
// multiplyby5.power=2
// console.log(multiplyby5(4)); // Outputs: 20
// console.log(multiplyby5.power); // Outputs: 2
// console.log(multiplyby5.prototype); // Outputs: {}
// function createuser(username,score){
//     this.username=username;//this used to refer current object
//this.score=score;
// }
// createuser.prototype.inc=function(){
//     this.score++;
//// createuser.prototype.print=function(){
//     this.score++;
//     const chai=new createuser("chai",5);
           //const tea=new createuser("tea",10);    
          //chai.print()    
    
 // console.log(myname.trim().length)//trim remove space
// let hero=["thor","spiderman","ironman"]
// let heropower={thor:"hammer",spiderman:"web",ironman:"suit",
//  getspiderpower:function(){
//     console.log(`spiderman power is ${this.spiderman}`);//this refer to current object}
//  }
// }
// Object.prototype.hitesh=function(){//array bhi object se hote hue jyega toh myhero me bhi hitesh milega
//     //access top hearchy 
//     console.log("hitesh present in all object");
// }//hitesh () ko sb access kr skta hai
// hero.hitesh()//access hitesh function from object prototype
// // heropower.hitesh()
// Array.prototype.heyhitesh=function(){//array ko di huui prop heropower ke pass hogi ya nhi
//     console.log("hey hitesh from array");}
// hero.heyhitesh()
// heropower.heyhitesh()//give error because heropower mai heyhitesh ka access nhi hai kyuki woh downward access nhi kr skta upward access kr skta hai
let myname="hitest    "
// console.log(myname.trueLength)//truelength not define 
String.prototype.trueLength=function(){//add new function in string prototype
    console.log(`${this}`);
    console.log(`${this.trim().length}`);//trim remove space

}
myname.trueLength()


