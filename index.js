//CallBack Hell Example
function acceptOrder(callback){
    if(true){
        console.log("Order Accepted");
        callback();
    }else{
        console.log("Order Rejected");
    }
}
function prepareFood(callback){
    if(true){
        console.log("Food Prepared");
        callback();
    }else{
        console.log("Food Not Prepared");
    }
}
function pickupOrder(callback){
    if(true){
        console.log("Order Picked up");
        callback();
    }else{
        console.log("order Not Picked up");
    }
}
function deliverOrder(callback){
    if(true){
        console.log("Order Delivered");
        callback();
    }else{
        console.log("Order Not Delivered");
    }
}
acceptOrder( ()=> {
    prepareFood( ()=> {
        pickupOrder( ()=> {
            deliverOrder( ()=> {
                console.log("Order Completed SuccessFully");
            })
        })
    })
})
