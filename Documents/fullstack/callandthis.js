//call
function setusername(username){
    this.username=username;
    console.log("called");
}
function createuser(username,email,password){//function ke ander function call karna
    this.email=email;
    this.password=password;
    // setusername(username);//actual mai ye call nhi kr rha hai mtlb call hone ke baad stack se uska refrence haat jayega uske saare varibale bhi
    setusername.call(this,username);//call use to call function and set this to current object
}
const chai=new createuser("chai","chai@gmail.com","5647")
    console.log(chai);