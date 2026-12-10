const URL = "http://localhost:3001/products/1"

//GET Method
let options= {
   method : "GET"
}
fetch(URL,options).then((res) => res.json())
.then(data => {
    console.log(data);
})

//POST Method

 let options1={
    method : "POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify( {
        "name" : "Soumya",

    })
};
fetch(URL,options1).then((res)=>{
    console.log(res.status,res.statusText);
}) 

//PUT Method
 let options2={
    method:"PUT",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify( {
        "id":"1",
        "name" : "Kavya Sri",
  
    })
};
fetch(URL,options2).then((res)=>{
    console.log(res.status,res.statusText)
}) 

//PATCH Method
 let options3={
    method:"PATCH",
    headers:{
        "Content-Type":"application/json"

    },
    body:JSON.stringify({
        "name":"Sravya",
    })
};
fetch(URL,options3).then( res => {
    console.log(res.status, res.statusText)
})

//DELETE Method

 let options4 = {
    "method": "DELETE"
 }
 fetch(URL,options4).then(res => {
    console.log(res.status,res.statusText)
 })
 


