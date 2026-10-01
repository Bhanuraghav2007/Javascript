const tinderuser=new Object();//creating object using object constructor //singleton 
tinderuser.id="123abc";
tinderuser.name="harsh";
tinderuser.age=22;  
tinderuser.isLoggedIn=true;
const regularuser={
  email:"regularuser@example.com",
    fullname:{
      userfullname:{
        firstname:"Regular",
      lastname:"User",
    }}};//creating object using object literal
    console.log(regularuser.email);//accessing object property
    console.log(regularuser["email"]);//accessing object property using bracket notation
    console.log(regularuser.fullname.userfullname.firstname);//accessing nested object property
    const obj1={1:"a",2:"b"}; //object with numeric keys
    const obj2={name:"harsh",age:22};//object with string keys
    const obj3=Object.assign({},obj1,obj2);//merging objects {} act as target object
    console.log(obj3);
    const obj4={...obj1,...obj2};//merging objects using spread operator
  const user=[
    {
        userid:1,
    },
{
    userid:2,
}
  ]//array of objects
  console.log(user[1].userid);//accessing array of object property
  console.log(tinderuser);
  console.log(Object.keys(tinderuser));//getting object keys as array //it datatype is array
  console.log(Object.values(tinderuser));//getting object values as array //it datatype is array
  console.log(Object.entries(tinderuser));//getting object key value pairs as array of arrays //it datatype is array
  console.log(tinderuser.hasOwnProperty("name"));//checking if object has property