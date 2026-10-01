const user={
    username:"john",
    age:30,
   
 }
 function handleobject(anyobject){
console.log(`username is ${anyobject.username} and age is ${anyobject.age}`);}//based on anyobject properties will be accessed
handleobject(user);//username is john and age is 30
 //or handle object({username:"alice",age:25});
 handleobject({username:"alice",age:25});//passing direct object without storing in variable
 const mynewaaray=[200,54,25,64]
 function handlearry(getarray){
    console.log(getarray);}
 handlearry(mynewaaray);