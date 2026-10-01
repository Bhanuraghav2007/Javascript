(function chai(){
    console.log("IIFE function called");
})();//firsr bracket me function define krty hn or dosry bracket me function call krty hn
//chai();//IIFE function called 0
//semicolon is must after IIFE function
(()=>{
    console.log("arrow IIFE called");
})();//arrow IIFE called
((a,b)=>{
    console.log(a+b);
})(5,10);//passing arguments to IIFE function 