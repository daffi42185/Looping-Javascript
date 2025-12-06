const prompt = require('prompt-sync')({sigint: true})

let sum = 0;
for (let i = 1; i <= 5; i++) {
    console.log(i)
    sum += i
}
console.log("jumlah = " + sum)