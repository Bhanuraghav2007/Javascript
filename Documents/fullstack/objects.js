const mysym=Symbol("key1");

const person = {
  name: "John",
  [mysym]: "some value",
  age: 30,
  city: "New York"
};
// Accessing object properties
console.log(person.name);
console.log(person[mysym]);//accessing symbol property
console.log(person["age"]);
person.age=31; //modifying property
//Object.freeze(person); //freezing the object
person.city="Los Angeles"; //this will not work as object is frozen
console.log(person.city);
person.greeting=function(){//adding method to object
  console.log("Hello");
}
console.log(person.greeting()); //adding method to object
person.greeting2=function(){
  console.log(`helllo, my name is ${this.name}`);//using this keyword to same object refrence
}
console.log(person.greeting2());
