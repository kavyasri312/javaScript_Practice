function order(){
    return new Promise ((resolve,reject) =>{
        resolve("Order Accepted");
    });
}
function dispatch(){
    return new Promise ((resolve,reject)=>{
        resolve("Order Dispatched");
    });
}
function shipped(){
    return new Promise ( (resolve,reject) => {
        resolve("Order Shipped");

    });
}
function tracking(){
    return new Promise((resolve,reject) => {
        resolve("Order Tracking");
    });
}
function delivered(){
    return new Promise((resolve,reject) => {
        resolve("Order Deliverred");
    });
}
order().then((orderres)=>{
    console.log(orderres);
    dispatch().then( (dispatchres) => {
        console.log(dispatchres);
        shipped().then((shippedres) => {
            console.log(shippedres);
            tracking().then((trackingres)=> {
                console.log(trackingres);
                delivered().then((deliveredres) => {
                    console.log(deliveredres);
                });
            });

        });
    });
});