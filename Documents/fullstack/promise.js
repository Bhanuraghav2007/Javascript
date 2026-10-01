const promisesone=new Promise(function(resolve,reject){
    //do an async task
    //Db calls,network calls
    setTimeout(function(){
        console.log(' asyn task completed')
        resolve();//phelen jo task complete hoga uske baad hi promise resolve hoga  mtlb then wla part chalega
    },1000)
})
//consume the promise 
promisesone.then(function(){//then ka connection hai resolve ke sath 
    console.log('promise resolved')//then aur resolve ko connect karne ke liye reolve function me likhna hota hai
})

new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log('asyn task 2')
        resolve(); //res
    },1000)
}) 
.then(function(){//bina second promise ko variable me store kiye bhi then ka use kr skte hai
    console.log('promise 2 resolved')
})
//
 
const promisethree=new Promise(function(resolve,reject){//network se koi data aya ho woh data pass karna padega
    setTimeout(function(){//value pass karne ke liye resolve('some value') likhna hota hai
       resolve({username:'chai',email:'bhanu@example.com'});
    },1000)
});

  promisethree.then(function(user){
    console.log(user);  //data lenge kaise
  })

const promisefour=new Promise(function(resolve,reject){
         setTimeout(function(){
            let error=false//true
            if(!error){
                resolve({username:"bhanu",password:"1025"})
            }
            else{
                reject('ERROR: something went wrong')
            }
         },2000)
        });
       promisefour.then((user)=>
            {console.log(user);
                return user.username //ye jo value returnhogi woh next then se handle hogi 
            })//chaining of promises=jo upar se value return hoti hai use next then me le ja skte hai
        .then((username)=>{
            console.log(username);//chai
        })
            .catch(function(err){
                console.log(err)
            })//catch method use krte hai error handle krne ke liye
   .finally(()=>{//ye hamesha chalega chahe promise resolve ho ya reject ho
    console.log("the promise is either resolved or rejected")
   })

   const promisefive=new Promise((resolve,reject)=>{
    setTimeout(()=>{
         let error=false//true
            if(!error){
                resolve({username:"bhanu",password:"1025"})
            }
            else{
                reject('ERROR:JS went wrong')
            }
         },2000)
        });
        //doosri tarah se 
        //async await =phele thodi daer wait karta hai promise ko resolve/reject hone ke liye
        // async function consumePromisefive(){
        //   const response=await promisefive
        //   console.log(response)
        // }//you cannot handle error  in async await
       //handle error using try catch block
         async function consumePromisefive(){   
            try{
               const response=await promisefive
               console.log(response)
            }catch(error){
               console.log(error)
            }
        }
        //testing json user
        // async function getAllusers(){
        //   try{
        //       const response=await fetch('https://jsonplaceholder.typicode.com/users')
        //       console.log(response)
        //      const data =  await response.json() //response ko bhi await dena padega use json mai covert hone mai time lagega
        //        console.log(data)
        //   }catch(error){
        //       console.log(error)
        //   }
        // }
        // getAllusers()
    //using then
    fetch('https://jsonplaceholder.typicode.com/users')
        .then((response)=>{
            return response.json()
        })
        .then((data)=>{
            console.log(data)})

    