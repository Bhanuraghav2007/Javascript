var c=90;
//var scope ko follow nhi karta 
function one(){
    const username="john";  
    function two(){
        const website="youtube.com";//two jo hai one ke ender hai is liye one ki variable access kr skta hai
        console.log(username);//accessing variable of parent function
    }
   // console.log(website);//error website is not defined one fun second fun ke ander ke website variable ko access ni kr skta
    two()
}
one()//one execute hoga iske baad two execute hoga
const addtwo= function(a,b){//declaration ke sath hi function ko assign kr dia
    return a+b;
}
console.log(addtwo(5,10));//function call
const addtwono=(num1,num2)=> ({username:"john"})
console.log(addtwono(3,4));//{ username: 'john' }
