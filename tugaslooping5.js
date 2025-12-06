const prompt = require('prompt-sync')({sigint: true})

let jumlah = 0;
for (let i = 1; i <= 5; i++) {
    jumlah += i;
}
console.log("1+2+3+4+5 = " + jumlah)