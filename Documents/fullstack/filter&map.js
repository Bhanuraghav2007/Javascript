const coding=['javascript','python','c++','java'];
coding.forEach((item,index)=>{//for each loop m second parameter index hota h
    console.log(`${index}: ${item}`);
}); 
const values=coding.forEach((item)=>{
    console.log(item);
    return item;//for each loop kuch return nhi krta h to undefined aayega
})
console.log(values); 

//filter
const numbers=[1,2,3,4,5,6,7,8,9,10];
// const filtered=numbers.filter((num)=>num>4);//filter method//condition like num>4 true hone pr hi value return krta h
// console.log(filtered);
const filtered=numbers.filter((num)=>{
    return num>4});//filter method//condition true hone pr hi value return krta h
//paranthesis pr khud return ho jaataa hai pr curly braces m return krna padta h
console.log(filtered);
const newnums=[5,6]
newnums.forEach((num)=>{
    if(num>4){
        newnums.push(num);       
    }
})
console.log(newnums);//infinite loop m chala jaayega kyuki array m new element add ho rha h

//reduce 
const  mynumbers=[1,2,3,4,5];
// const sum=mynumbers.map((num)=>num+10) //map callback function hai sabko iretate karega khud hi return kr dega
// console.log(sum);//[ 11, 12, 13, 14, 15 ]
const newnum=mynumbers.map((num)=>num*10).map((num)=>num+1)
                                                        .filter((num)=>num>=40)//chaining--map lagane ke baad filter laga lu
console.log(newnum)// 11 21 31 41 