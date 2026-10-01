const user={
    username:"john",
    age:30,
    welcomemessage:function(){
        console.log(`welcome back ${this.username} !`);//current content of user object ko refer kr rha hai this keyword
        console.log(this);//this only use inside object function , puri object ko refer krta hai
        //console.log(this.username);// give error if use this outside function/object
    }

}
user.welcomemessage();//function call
user.username="alice";//username property ki value change kr di cuurent context chnage kr diya
console.log(this); // o/p {} dega kyuki koi global object nhi hai
user.welcomemessage();//welcome back alice ! output ayega
// const chai=function(){
//     let username="bob";
//     console.log(this.username);//in regular function this refer krta hai global object ko
// ye output undefine dega kyuki this function mai global object ko refer kr rha hai aur global object ma username property ni hai
// };
// chai()//undefined kyuki username property ni hai


//arrow fun
const chai=()=>{
    let username="bob";
    console.log(this.username);//in arrow function this refer krta hai surrounding scope ko
}
chai()
const addtwo=(a,b)=>a+b;//arrow function with implicit return
console.log(addtwo(5,10));//15
