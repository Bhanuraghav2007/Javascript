const arr=[1,2,3,4,5];  //isme jaroori nhi similar type ke element ho and also resizable ho sakte hai
console.log(arr[2]);
console.log(arr.length);
arr.push(6);
arr.pop()
arr.unshift(7)//add ele at starting
arr.shift()//remove from front 
console.log(arr);
console.log(arr.includes(4));
const newarr=arr.join()
console.log(newarr);//joins array elements as string
const str="hello world";
const strarr=str.split(" ");    
console.log(strarr);//splits string into array based on separator
const slicearr=arr.slice(1,4);//slices array from index 1 to 3
console.log(slicearr);
const splicearr=arr.splice(1,3);//removes 3 elements from index 1 manipulate org array
console.log(splicearr);
const marvelarr=[10,20,30,40,50];
const dcarr=[5,15,25,35,45];
marvelarr.push(dcarr)
console.log(marvelarr);//array ke ander array aa jayega
const combinedarr=marvelarr.concat(dcarr);// concat returns new array
console.log(combinedarr);
const combine=[...marvelarr,...dcarr];//using spread operator
console.log(combine);
//flat array
const nestedarr=[1,2,[3,4],[5,6,[7,8]]];
const flatarr=nestedarr.flat(2);
console.log(flatarr);
console.log(Array.from("bhanu"))
 