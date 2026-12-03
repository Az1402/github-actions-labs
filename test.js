
const assert = require("assert");

function greet(name) {
    return `Hello ${name}, welcome to DevOps!`;
}

assert.strictEqual(
    greet("Atharv"),
    "Hello Rahul, welcome to DevOps!"
);

console.log("All tests passed!");
