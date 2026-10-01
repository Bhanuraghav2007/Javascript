// for of =it is like for each loop but it is used for iterables like array,string,map etc
const array = ['apple', 'banana', 'cherry'];
l
for (const fruit of array) {//array mtlb kis object ya array k elements ko loop krna
    console.log(fruit);
}
// for of kisi bhi array strng object k elements ko loop krta h
const string = 'hello';

for (const char of string) {
    console.log(char);
} 
//maps
const map = new Map();
map.set('name', 'Alice');//name ki value ko set krna
map.set('age', 30);
map.set('city', 'New York');//value unique hoti h
//for (const key of map) {
    //console.log(key);//ye key value pair print krta h array ki form mai ek sath
//}
for (const [key, value] of map) {
    console.log(`${key}: ${value}`);
}
const myobject={
    'game1':'cricket',
    'game2':'football',
    'game3':'hockey'
}
// for(const [key,value] of myobject){//ye itreable  nhi hai kyuki//for of loop object pr aise kaam nhi karta
//     console.log(`${key}: ${value}`);
// }

const myobject={
    'game1':'cricket',
    'game2':'football',
    'game3':'hockey'
}
// for(const [key]of myobject){//ye itreable  nhi hai kyuki//for of loop object pr aise kaam nhi karta

const myobj={
    js:'javascript',
    cpp:'c++',
    py:'python',
}
for (const key of Object.keys(myobj)){//object.keys se hum keys ko array m convert kr dete h
    console.log(`${key}: ${myobj[key]}`);
}
//toh ab object ko iterate karne ka tarika == iske liye hum for in loop ka use karenge
const myobj={
    js:'javascript',
    cpp:'c++',
    py:'python',
}
for (const key in myobj){
    console.log(`${key}: ${myobj[key]}`);
}
//console.log(key);  isse saari key print ho jayegi
// console.log(myobject[key]); isse saari value print ho jayegi
// }

const prog=['java','python','c++','javascript'];
for(const key in prog){
   // console.log(key)//aise krne pr index milta h kyuki array ka index key hota h
    console.log(prog[key]);//aise krne pr value milti h
}
//for in loop map pr kaam nhi krta h kyuki map iterable h aur for in loop iterable pr kaam nhi krta h

 

const languages=['python','javascript','c++'];
languages.forEach(function(lang){//for each loop   //callback function=iska koi naam nhi hota aur apne app call hota hai 
    console.log(lang);
});
languages.forEach((item)=>{//arrow function//single parameter m parenthesis lagate
    console.log(item); 
});
function logItem(item){//callback function ko alag se define krke bhi use kr skte h
    console.log(item);
}
languages.forEach(logItem);

const mycoding=[
    {
        langname:"js",
        langfile:".js",
    },
    {
        langname:"js",
        langfile:".js",
    }
    {
        langname:"js",
        langfile:".js",
    }
]
mycoding.forEach((item)=>{
    console.log(item.langname);
    console.log(item.langfile);
})