//classes
//collection of properties and methods
//why use
//object literal;constructor function;prototype;classes;instances
const obj={
    name:'Ravi',//properties
    age:24,
    getuserdetail://method hai
    function(){
        console.log("got user detail from database")
        console.log(this);
        return `${this.name} and age is ${this.age}`;
    }}
// }
// console.log(obj.name);
// console.log(obj.getuserdetail())


//constructor function=haar baar new instance create karne ke liye use hota hai
//new keyword is a constructor 
function user(username,logincount,islogin){ 
    this.username=username //this refers to the current instance
    //this.uswername hamra variable hai
    logincount=this.logincount
    islogin=this.islogin
    this.getuserdetail=function(){
        console.log(`username is ${this.username} and login count is ${this.logincount} and islogin is ${this.islogin}`)
    }
    return this;//optional
}
//fuction caling
//const user1= user('Ravi',23,true) 
const user1= new user('Ravi',23,true)//new naya object ya context create karega

const user2= new user('Ramesh',25,false)//overwrite every value isse bachne ke liye new keyword ka use karte hai
console.log(user1);