let value="23abc";
console.log(typeof(value));
innum=Number(value);
console.log(typeof(innum));
console.log(innum);
const othernum=123.8966
console.log (othernum.toPrecision(3))
other=100000
console.log (other.toLocaleString('en-IN'))   
let mydate=new Date();
console.log(mydate.toDateString()); 
console.log(mydate.toLocaleString());
console.log(mydate.toLocaleString(`default`
    ,{weekday:'long',year:'numeric'}));
console.log(mydate.toString ());
console.log(mydate.getFullYear());
console.log(mydate.getTime());//gives time in milliseconds from 1 Jan 1970
console.log(mydate.getDay());
let createdate=new Date(2020,0,15,10,33,30);
console.log(createdate.toLocaleString());
let timestamp=Date.now()