
function addtwonumbers(a, b) {//types dene ki jaroorat nhi hai
    console.log(a + b);
}   
addtwonumbers(5, 10);//arguments 5 and 10 will be passed to a and b respectively
addtwonumbers(20, "30");//arguments 20 and "30" will be passed to a and b respectively
function addtwonumber(a, b) {
   let c = a + b;
    return c;
}
sum = (addtwonumber(5, 10));
console.log(sum);//15
 function loginusermessage(username="guest"){//also can give default value to parameter like function loginusermessage(username="guest")
    if(username==undefined|| username=="")
{  console.log( "please enter your name");
    return;// to exit from function
}
    return `welcome back ${username} !`;
 }
 loginusermessage("john");  // not printed to console
 console.log(loginusermessage("john"));//welcome back john !
 //jb pta na ho kitne arguments pass hon gy to function to us case me rest parameter use krty hn
//  function calculatcartprice(val1,val2,...num1){//...prices is rest parameter
//     return num1

//  }
//  console.log(calculatecartprice(100,200,300,400,500))//[ 100, 200, 300, 400, 500 ]
 