//es6 ke baad ki kahani 
// class user{
//     constructor(username,email,password){
//         this.username=username;
//         this.email=email;
//         this.password=password;
//         this.score=0;
//     }
//     encryptpassword(){
//         return `${this.username}*${this.password}*2024`;
//     }
// }
// const chai =new user("chai","chai@gmail.com","5647");
// console.log(chai);
// console.log(chai.encryptpassword());
//behind the scene prototype use ho rha hai

// //prototype ka use krke hum function ke ander naye function add kr skte hai
// function user(username,email,password){
//      this.username=username;
//         this.email=email;
//         this.password=password;
//         this.score=0;}
// user.prototype.encryptpassword=function(){
//     return `${this.username}*${this.password}*2024`;
// }
// const tea=new user("tea","tea@gmail.com","1234")
// console.log(tea.encryptpassword());

class user{
    constructor(username){
        this.username=username;
    }
    logme(){
        console.log(`you are logged in as ${this.username}`);
    }
}
class teacher extends user{ //inheritance
    constructor(username,email,password){
        super(username);//call parent class ka constructor // ab call aur this se fun call karne ki jarurat nhi hai
        this.email=email;
        this.password=password;
    }
    addcourse(){
        console.log(`teacher ${this.username} added course`);
    }
}
const chai =new teacher("chai","chai@gmail.com","5647"); 
chai.addcourse();

//static method= static se hum us instance ko access nhi kr skte hai
class user{
    constructor(username){
        this.username=username;
    }
    static login(username,password){//static se ab ye method access nhi ho payega kisi aur child ko
        console.log(`user ${username} logged in with password ${password}`);
    }
}