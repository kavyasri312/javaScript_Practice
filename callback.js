//CallBack Function -is a function passed as an argument to another function and executed inside that function.


function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function message() {
    console.log("Welcome to JavaScript");
}

greet("Kavya", message);

//Asynchronous callBack Function  
function asyncCallback() {
    setTimeout(() => {
        console.log("Asynchronous operation completed");
    }, 1000);
}

greet("Kavya", asyncCallback);