
function sub(val) {
    return new Promise((res, rej) => {
        res(val - 5);
    });
}

function mul(val) {
    return new Promise((res, rej) => {
        res(val * 2);
    });
}
function div(val){
    return new Promise((res,rej) => {
        res(val/2);
    });
}

sub(10).then((subres) => {
    console.log("Subtraction:", subres);
});

mul(10).then((mulres) => {
    console.log("Multiplication:", mulres);
});
div(12).then((divres) => {
    console.log("Division:", divres);
});


sub(10).then ((subres) => {
    console.log(subres);
    mul(subres).then((mulres) => {
        console.log(mulres);
        div(mulres).then((divres) => {
            console.log(divres);
        });
    });
});