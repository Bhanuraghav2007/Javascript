if (2==="2"){//strict equality operator checks value and type both
    console.log("condition is true");
}
if(2=="2"){//loose equality operator checks value only
    console.log("condition is true");
}
if(score>100){
    const power="god mode";
    console.log(`you have unlocked ${power}`);
}
console.log(`your power is ${power}`);//error power is not defined as its block scope variable  var power likte toh error nhi aata 
const score=75;
if(score>50) console.log("you have unlocked level 1");//if only one statement hai to curly braces ni lagani pdti it use implicit scope
const userloggedin=true;
const debitcard=true;
if(userloggedin && debitcard){
    console.log("you can purchase");
}  
//
  const usermail="user@example.com";
  if(usermail){//if usermail is not empty string or null or undefined
    console.log("send email to user");  
  }
    else{
        console.log("cannot send email");
    }
    //falsy values in javascript
    //false
    //0, -0, NaN
    //"" (empty string)
    //null
    //undefined
    //truthy values in javascript
    //true,'false' (non empty string)
    //any number other than 0 and NaN
    //[],{} (empty array and object)
    //" " (non empty string)    
    const empobj={};
    if(Object.keys(empobj).length===0){//checking if object is empty
        console.log("object is empty");
    }
    // Nullish coalescing operator(??)
    const value = 5 ?? 10; // value will be 5 because it's not null or undefined
    value = null ?? 10; // value will be 10 because the left side is null
    value = undefined ?? 10; // value will be 10 because the left side is undefined
     console.log(value);
     terniary operator
     const result = condition ? value1 : value2;
     const iceteaprice=100
     iceprice>=80?console.log("ice tea is expensive"):console.log("ice tea is cheap");