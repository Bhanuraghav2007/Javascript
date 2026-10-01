for(let i=0;i<5;i++){
    console.log(i);
    if(i===2){
        console.log("i value is 2");
        break;
}
}
for(let i=0;i<5;i++){
    console.log(i);
    if(i===2){
        console.log("i value is 2");
        continue;
}
}
//console.log(i);//error i is not defined because let is block scopedfor
for(let i=0;i<5;i++){
    console.log(`outrside loop i value is ${i}`);//sidekick scope me i ki value access ni kr skta
for(var j=0;j<5;j++){
    console.log(`inner j value is ${j} and outer i value is ${i}`);
    console.log(i+"*"+j+"="+(i*j));
}}
let arrayofnumbers=[10,20,30,40,50];
for(let index=0;index<arrayofnumbers.length;index++){
    console.log(`index is ${index} and value is ${arrayofnumbers[index]}`);
}