// var let const 
// declearation & initialization
var a; // declearation
a = 10; // declearation + initialization
console.log(a); // 10

var b = 20;
var b = 30; // redeclaration
console.log(b); // 30

// scope: global, function, block
function test() {
    var c = 40; // function scope
    console.log(c); // 40
}

function test2() {
    if (true) {
        let d = 50; // block scope
        console.log(d); // 50
    }
}
test();
test2();

console.log(s); // ReferenceError: c is not defined

var s = 60; // declearation + initialization