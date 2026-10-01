const array=[1,2,3,4,5]
//0+1+2+3
const mytotal=array.reduce(function(acc,currval){//curval=currentvalue
    console.log(`acc: ${acc} and currval: ${currval}`)
    return acc+currval //acc=acc+currval//acc=0+1=1,acc=1+2=3,acc=3+3=6,acc=6+4=10,acc=10+5=15 hoti rahegi jn tk saare element na iterate ho jaye
    //acc mai jo bhi value return hogi woh aa jayegi
},0) //0 is initial value of acc
console.log(mytotal);
const shopcart=[
    {
        itemname:"dev course",
        price:599

    },
    {
        itemname:"data",
        price:466
    },
]
//add array value
const pricepay=shopcart.reduce((acc,item)=>acc+item.price,0)
console.log(pricepay);