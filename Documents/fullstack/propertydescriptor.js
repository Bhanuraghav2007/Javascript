const chai={
    name:'ginger chai',
    price:240,
   isavailable:true,
   orderchai:function(){
    console.log("chai nhi bani");
   }
}
console.log(Object.getOwnPropertyDescriptor(chai,"name"))//hidden deatail of objects or prop 
Object.defineProperty('chai','name',{
    //writable:false, ab hum chai mai name change nhi kr payenge 
    enumrable:true,//aagr false kiya toh for loop nhi lagega name iterate nhi hoga
})
for(let [key,value]of Object.entries(chai)){//
    if(typeof value !== 'function'){ //function aate hi code faat jayega  
        console.log(`${key}:${value}`);
    }
}
// Object.getOwnPropertyDescriptor(chai,"name"))//hidden deatail of object property