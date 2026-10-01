//singleton=apne tarike ka ek hi object hai =object.create
//literal mai singleton nhi banta 
//object literal
const mysym=Symbol("key1")//symbol declaration
const jsuser={
    name:"bhanu",//key value pair
    [mysym]:"some value",//correct way to declare symbol in object
    age:18,
location:"gzb",
isloggedin:true,
lastlogin:[monday,sat]
}
//accessing object property
console.log(jsuser.name);
console.log(jsuser["age"]);//string ki tarah pass kareneg
console.log(jsuser[mysym]);//symbol ki tarah pass kareneg
//to change value of object
jsuser.age=19;
//to lock value
Object.freeze(jsuser);
jsuser["location"]="delhi";
//fun ko variable ki tarah treat kr skate hai
jsuser.greeting=function(){//adding function to object
    console.log("hello");
}
jsuser.greetingtwo=function(){//adding function to object
    console.log(`hello js user,${this.name}`);//this keyword is used to refer current object");//mtlb jsuser object ko refer kr rha hai mtlb uske ander ki property ko refer kr rha hai
}
console.log(jsuser.greeting());//function call