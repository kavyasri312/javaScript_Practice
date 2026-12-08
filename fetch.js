fetch("https://dummyjson.com/quotes")
 .then((res) => res.json())
  .then((data) => {
    for(let i=0;i<data.quotes.length;i++){
     console.log(data.quotes[i]);
        console.log(data.quotes[i].id);
        console.log(data.quotes[i].author);
        console.log(data.quotes[i].quote);
    }
  })
  .catch((error) => {
    console.log(error);
});


fetch("https://dummyjson.com/todos")
.then((res) => res.json())
.then((data)=>{
    for(let i=0;i<data.todos.length;i++){
        console.log(data.todos[i]);
        console.log(data.todos[i].id);
        console.log(data.todos[i].userId);
        console.log(data.todos[i].completed);
        console.log(data.todos[i].todo);
 }
})


fetch("https://jsonplaceholder.typicode.com/photos")
.then ( (res) => res.json())
.then((data)=>{
    for(let i=0;i<data.length;i++){
        console.log(data[i]);
    console.log(data[i].url)
   console.log(data[i].albumId)
   console.log(data[i].title)
   console.log(data[i].id)
   console.log(data[i].thumbnailUrl)
    }
})


fetch("https://pokeapi.co/api/v2/pokemon/ditto")
.then( (res) =>res.json())
.then( (data) => {
   
        console.log(data);
        console.log(data.name);
    
   
})
